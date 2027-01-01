// Puts the WattPlane docs into ./wattplane-docs for the site build. package.json runs it first,
// in every build ("build", before the client-name check) and before the dev server ("start"):
//   node scripts/fetch-wattplane-docs.mjs
//
// Where the pages come from, in this order:
//   1. WATTPLANE_DOCS_DIR     a local folder that is the repository's docs/ folder
//   2. the repository named in wattplane-docs.map.json, at the tag in wattplane-docs.ref:
//        with no token, the archive from codeload.github.com, which is not GitHub's REST API
//        and so not held to its 60 requests an hour for each address (build machines share
//        addresses)
//        with WATTPLANE_DOCS_TOKEN set, the archive from GitHub's REST API, sent with the token,
//        so that a private repository can be read. If GitHub refuses the token (401 or 403, as
//        when it has expired), the archive comes from codeload with no token, and the log says so
//
// What it does to the pages:
//   - leaves out what the map names under "leaveOut": the index, which the site's own docs home
//     replaces, and dev/
//   - adds `sidebar_label`, the page's name in the map, to each page's front matter, and
//     `description`, unless the page sets one: its first paragraph as plain text, the words
//     GitHub shows without the marks of links, code and emphasis (Docusaurus would make one
//     itself, but it drops any text between two colons, as in "until 14:30")
//   - turns links to a page into the page's address on the site (/wattplane/docs/concepts),
//     links that leave docs/ into links to the repository at the same tag (to a folder, or the
//     repository itself, as a folder: tree/), links to the index or to docs/ itself into links to
//     the site's docs home, and links to dev/ into links to the repository
//   - makes each page readable as MDX 1, which is how this site (Docusaurus 2) reads every .md
//     file, without changing a word of it. The page is read with the Markdown reader MDX 1 uses
//     (remark-parse 8), once as GitHub reads it and once as MDX 1 does. Code blocks and code spans,
//     wherever they are (indented, in a quote or a list, over more than one line), and HTML
//     comments are left as they are. Only what MDX 1 cannot read is changed, so that the page
//     shows the text GitHub shows:
//       <br> and other tags HTML leaves open       closed, as <br/>
//       HTML attributes JSX does not know          given their JSX names (colspan -> colSpan);
//                                                  class and style are left out, as GitHub does
//       attribute values without quotes            put in quotes
//       a tag GitHub does not show (<release>)     left out, as GitHub does, with a note
//       a tag GitHub shows as text (<script>)      written with &lt;
//       in the lines MDX 1 reads as HTML:          MDX 1 reads a block that starts with a tag as
//         braces, and a "<" that starts no tag     HTML, to the next blank line, even in a
//                                                  paragraph: &#123;, &#125; and &lt;. Markdown
//                                                  links there are left as they are, as GitHub
//                                                  shows them as typed in HTML
//       a block that starts with import or export  its first letter written as an entity
//     What MDX 1 reads as GitHub does is left as it is: braces in a sentence, an address in
//     angle brackets (<https://...>), a "<" that starts no tag, and HTML comments.
//   - copies the site's own docs home in as index.mdx
//
// It stops the build with an error that says why, and leaves ./wattplane-docs as it was, when a
// page of the map is missing, when docs/ holds a page (.md, .mdx or .markdown) the map does not
// know, when a page links to a page that is not there, or when a page would not show in MDX 1 the
// words GitHub shows. The last names the page and the line, and says what to change:
//   - Markdown in lines MDX 1 reads as HTML: a paragraph that starts with a tag
//     (<b>Note:</b> see [Install](install.md)), a line in a paragraph that starts with a tag,
//     or a code span that runs on to a line that starts with one. MDX 1 would show the Markdown
//     as typed (or break the code span), where GitHub reads it as Markdown
//   - a tag that is not closed in the paragraph, or the run of HTML blocks, where it opens
//     (Set the password to <a password>): GitHub shows nothing for it, and MDX 1 cannot read it
//   - text after "-->" on the line that ends an HTML comment, or a comment inside HTML
//   - a tag that goes on past the end of its line (<img, then src=... on the next): the
//     conversion reads one line at a time and would show it as text
//   - anything else MDX 1 cannot read, found by compiling the page with MDX 1 itself
//
// Known differences from GitHub that it does not change: GitHub's alerts ("> [!NOTE]") show as a
// quote that starts with "[!NOTE]"; an id in a heading ("## Limits {#limits}") is taken as the
// heading's id, not shown; and a block between ":::" lines is a Docusaurus admonition.
// None is in the docs now.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'wattplane-docs');
const HOME_PAGE = path.join(ROOT, 'src', 'wattplane', 'docs-home.mdx');
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'wattplane-docs.map.json'), 'utf8'));
const ref = fs.readFileSync(path.join(ROOT, 'wattplane-docs.ref'), 'utf8').trim();
// A page of docs/: what Docusaurus builds (.md, .mdx), and .markdown, which GitHub shows.
const PAGE = /\.(md|mdx|markdown)$/;

class Stop extends Error {}
const fail = (message) => {
  throw new Stop(message);
};
const notes = [];

// ---------- The map ----------

// Every page of the map, as file name -> name in the sidebar.
function pagesOfMap() {
  const found = new Map();
  const walk = (pages) => {
    for (const page of pages) {
      found.set(`${page.id}.md`, page.label);
      if (page.under) walk(page.under);
    }
  };
  for (const group of map.groups) walk(group.pages);
  return found;
}

function leftOut(relative) {
  return map.leaveOut.some((entry) => (entry.endsWith('/') ? relative.startsWith(entry) : relative === entry));
}

// ---------- The source ----------

function listFiles(dir, base = dir) {
  const found = [];
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...listFiles(full, base));
    else if (entry.isFile()) found.push(path.relative(base, full).split(path.sep).join('/'));
  }
  return found.sort();
}

let downloaded = null; // the temporary folder of a download, removed at the end

async function download(url, headers) {
  try {
    return await fetch(url, {headers, redirect: 'follow', signal: AbortSignal.timeout(120000)});
  } catch (error) {
    fail(`the download of ${map.repo} at ${ref} failed: ${error.cause?.message || error.message}`);
  }
}

// The repository's docs/ folder, and the folder the repository is in (to tell its folders from
// its files): a local folder, or a download from GitHub.
async function source() {
  const local = process.env.WATTPLANE_DOCS_DIR;
  if (local) {
    const dir = path.resolve(local);
    if (!fs.existsSync(dir)) fail(`WATTPLANE_DOCS_DIR does not exist: ${dir}`);
    console.log(`fetch-wattplane-docs: reading ${dir}`);
    return {dir, repository: path.dirname(dir)};
  }
  if (typeof fetch !== 'function') fail('the download needs Node 18 or later');
  const token = process.env.WATTPLANE_DOCS_TOKEN;
  const codeload = `https://codeload.github.com/${map.repo}/tar.gz/refs/tags/${encodeURIComponent(ref)}`;
  const url = token ? `https://api.github.com/repos/${map.repo}/tarball/${encodeURIComponent(ref)}` : codeload;
  const headers = {'User-Agent': 'baaz-site-build'};
  if (token) {
    headers.Accept = 'application/vnd.github+json';
    headers.Authorization = `Bearer ${token}`;
  }
  console.log(`fetch-wattplane-docs: downloading ${map.repo} at ${ref} from ${new URL(url).host}`);
  let response = await download(url, headers);
  if (token && (response.status === 401 || response.status === 403)) {
    // A token that has expired or been taken back: the repository may be public by now.
    console.log(
      `fetch-wattplane-docs: GitHub refused WATTPLANE_DOCS_TOKEN (${response.status}); downloading without it, ` +
        'from codeload.github.com. Renew the token, or remove it once the repository is public.',
    );
    response = await download(codeload, {'User-Agent': 'baaz-site-build'});
  }
  if (!response.ok) {
    fail(
      `GitHub answered ${response.status} for ${map.repo} at ${ref}. Is the repository public, and is ${ref} one of its tags? ` +
        'To build from a local docs/ folder, set WATTPLANE_DOCS_DIR.',
    );
  }
  downloaded = fs.mkdtempSync(path.join(os.tmpdir(), 'wattplane-docs-'));
  const archive = path.join(downloaded, 'repo.tar.gz');
  fs.writeFileSync(archive, Buffer.from(await response.arrayBuffer()));
  // The archive holds one top folder with the whole repository in it; only docs/ is used.
  try {
    execFileSync('tar', ['-xzf', archive, '-C', downloaded, '--strip-components=1'], {stdio: 'pipe'});
  } catch (error) {
    fail(`the archive of ${map.repo} at ${ref} could not be unpacked: ${String(error.stderr || error.message).trim()}`);
  }
  const dir = path.join(downloaded, map.docsFolder);
  if (!fs.existsSync(dir)) fail(`the archive of ${map.repo} at ${ref} holds no ${map.docsFolder}/ folder`);
  return {dir, repository: downloaded};
}

// ---------- Reading a page as GitHub and as MDX 1 read it ----------

// Docusaurus 2.4 compiles every page with MDX 1 (@mdx-js/mdx 1.6.22), which reads Markdown with
// remark-parse 8. These are found the way the build finds them: through the docs plugin, its MDX
// loader and MDX 1.
const requireHere = createRequire(import.meta.url);
const mdxLoader = createRequire(requireHere.resolve('@docusaurus/plugin-content-docs')).resolve('@docusaurus/mdx-loader');
const mdxPath = createRequire(mdxLoader).resolve('@mdx-js/mdx');
const requireMdx = createRequire(mdxPath);
const mdx = requireMdx(mdxPath);
const unified = requireMdx('unified');
const remarkParse = requireMdx('remark-parse');
const remarkMdx = requireMdx('remark-mdx');
const footnotes = requireMdx('remark-footnotes');
const {isImportOrExport} = requireMdx('@mdx-js/util');

// MDX 1 reads a block that starts with import or export as code, and hands it to Babel, which
// throws on a sentence. Here such a block is only marked.
function markImportExport() {
  const tokenize = function (eat, value) {
    const end = value.indexOf('\n\n');
    const block = end === -1 ? value : value.slice(0, end);
    if (isImportOrExport(block)) return eat(block)({type: 'esSyntax', value: block});
    return undefined;
  };
  tokenize.notInBlock = true;
  this.Parser.prototype.blockTokenizers.esSyntax = tokenize;
}
// As GitHub reads it: remark-parse with the footnotes MDX 1 adds, and nothing of MDX.
const asGithub = unified().use(remarkParse).use(footnotes).freeze();
// As MDX 1 reads it: the same with remark-mdx, which reads a block that starts with a tag as HTML
// (JSX) to the next blank line, even in a paragraph.
const asMdx = unified().use(remarkParse).use(remarkMdx).use(footnotes).use(markImportExport).freeze();

function walk(node, visit, parent = null) {
  visit(node, parent);
  for (const child of node.children || []) walk(child, visit, node);
}
// The nodes that hold blocks; a jsx node in one of them is a block of HTML, in any other a tag.
const BLOCK_PARENTS = new Set(['root', 'blockquote', 'listItem', 'footnoteDefinition']);

// The parts of a page that are left as they are, as offsets [start, end): code blocks and code
// spans, as GitHub reads them, and HTML comments.
function heldParts(text, github) {
  const parts = [];
  walk(github, (node) => {
    if (node.type === 'code' || node.type === 'inlineCode') parts.push([node.position.start.offset, node.position.end.offset]);
  });
  const inCode = (at) => parts.some(([start, end]) => at >= start && at < end);
  for (const comment of text.matchAll(/<!--[\s\S]*?(?:-->|$)/g)) {
    if (!inCode(comment.index)) parts.push([comment.index, comment.index + comment[0].length]);
  }
  return parts.sort((a, b) => a[0] - b[0]);
}

// Applies `change` to the text of a line outside its held parts. The held parts are set aside and
// put back, so that `change` can still see where they were (a code span may be the text of a
// link, as in [`examples/ems`](../examples/ems/)).
function outsideHeld(line, start, held, change) {
  const parts = [];
  let text = '';
  let at = 0;
  for (const [from, to] of held) {
    const a = Math.max(from - start, at);
    const b = Math.min(to - start, line.length);
    if (b <= a) continue;
    text += `${line.slice(at, a)}\u0000${parts.length}\u0000`;
    parts.push(line.slice(a, b));
    at = b;
  }
  text += line.slice(at);
  return change(text).replace(/\u0000(\d+)\u0000/g, (whole, index) => parts[Number(index)]);
}

// ---------- Links ----------

const repoUrl = (repoPath) => `https://github.com/${map.repo}/blob/${ref}/${repoPath}`;
const treeUrl = (repoPath) => `https://github.com/${map.repo}/tree/${ref}${repoPath ? `/${repoPath}` : ''}`;
const rawUrl = (repoPath) => `https://raw.githubusercontent.com/${map.repo}/${ref}/${repoPath}`;
const isAbsolute = (target) => /^([a-z][a-z0-9+.-]*:|\/\/|\/)/i.test(target);

// Whether a link leads to a folder: it ends with "/", or the folder is there.
const isFolder = (base, relative, file) =>
  file.endsWith('/') || relative === '' || Boolean(fs.statSync(path.join(base, relative), {throwIfNoEntry: false})?.isDirectory());

// Where a link of a page leads: to a page or file of the docs (kept as it is), to the docs home,
// or to the repository.
function resolveTarget(target, page, context, {raw = false} = {}) {
  // An address in angle brackets, [text](<address>), is resolved without them and kept in them.
  if (/^<.*>$/.test(target)) return `<${resolveTarget(target.slice(1, -1), page, context, {raw})}>`;
  if (isAbsolute(target) || target.startsWith('#')) return target;
  const {pages, dir, repository} = context;
  const hashAt = target.indexOf('#');
  const file = hashAt === -1 ? target : target.slice(0, hashAt);
  const hash = hashAt === -1 ? '' : target.slice(hashAt);
  const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(page), file));
  if (resolved === '..' || resolved.startsWith('../')) {
    const repoPath = resolved.replace(/^(\.\.(\/|$))+/, '').replace(/\/$/, '');
    if (!raw && isFolder(repository, repoPath, file)) return treeUrl(repoPath) + hash;
    return (raw ? rawUrl(repoPath) : repoUrl(repoPath)) + hash;
  }
  if (resolved === 'README.md' || resolved === '.' || resolved === './') return map.route;
  const inDocs = resolved.replace(/\/$/, '');
  if (!raw && isFolder(dir, inDocs, file)) return treeUrl(`${map.docsFolder}/${inDocs}`) + hash;
  if (leftOut(resolved)) return (raw ? rawUrl : repoUrl)(`${map.docsFolder}/${resolved}`) + hash;
  if (raw) return rawUrl(`${map.docsFolder}/${resolved}`);
  if (resolved.endsWith('.md')) {
    if (!pages.has(resolved)) fail(`${page} links to ${resolved}, which is not a page of the docs`);
    // A link to a page becomes the page's address on the site (see bracketed below).
    return `${map.route}/${resolved.replace(/\.md$/, '')}${hash}`;
  }
  return target;
}

// A Markdown picture: kept when it is inside docs/, where the site builds it in;
// read from the repository when it is outside.
function resolvePicture(target, page) {
  if (isAbsolute(target)) return target;
  const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(page), target));
  return resolved.startsWith('../') ? rawUrl(resolved.replace(/^(\.\.\/)+/, '')) : target;
}

// An address on the site, or in the page, goes in angle brackets, [text](</wattplane/docs/concepts>):
// the link is the same, and Docusaurus 2.4 no longer reads it as a link to a file. Its pattern
// for those runs on past a link's end, so that in "([settings.md](settings.md)), and
// [concepts.md](concepts.md)" it reads one link, "settings.md)), and [concepts.md", which is not
// there, and stops the build.
const bracketed = (target) => (/^(<|[a-z][a-z0-9+.-]*:)/i.test(target) ? target : `<${target}>`);

// Rewrites the links of a line, with its held parts set aside. In a line MDX 1 reads as HTML
// (`inHtml`), Markdown links are left as they are: GitHub shows them as typed in HTML.
function rewriteLinks(held, page, context, inHtml) {
  const markdown = inHtml
    ? held
    : held
        // ![alt](target), [text](target) and [text](target "title")
        .replace(/(!?)(\[[^\]]*\]\()([^)\s]+)((?:\s+"[^"]*")?\))/g, (whole, bang, open, target, close) =>
          `${bang}${open}${bracketed(bang ? resolvePicture(target, page) : resolveTarget(target, page, context))}${close}`)
        // [label]: target (not a footnote)
        .replace(/^(\s*\[(?!\^)[^\]]+\]:\s*)(\S+)/, (whole, open, target) => `${open}${resolveTarget(target, page, context)}`);
  return (
    markdown
      // href="target" in HTML
      .replace(/(\shref=")([^"]+)(")/g, (whole, open, target, close) => `${open}${resolveTarget(target, page, context)}${close}`)
      // src="target" and srcset="target" in HTML: the site does not build these in,
      // so they are read from the repository
      .replace(/(\s(?:src|srcset)=")([^"]+)(")/g, (whole, open, target, close) =>
        `${open}${resolveTarget(target, page, context, {raw: true})}${close}`)
  );
}

// ---------- MDX 1 ----------

// The tags GitHub shows (the elements its sanitizer keeps). Every other tag it leaves out,
// except the ones its tag filter shows as text.
const SHOWN_TAGS = new Set(
  ('a abbr b bdi bdo blockquote br caption center cite code col colgroup dd del details dfn div dl dt em ' +
    'figcaption figure h1 h2 h3 h4 h5 h6 hr i img ins kbd li mark ol p picture pre q rp rt ruby s samp small ' +
    'source span strike strong sub summary sup table tbody td tfoot th thead time tr tt u ul var wbr').split(' '),
);
const TEXT_TAGS = new Set('iframe noembed noframes plaintext script style textarea title xmp'.split(' '));
const VOID_TAGS = new Set('area base br col embed hr img input link meta source track wbr'.split(' '));
// HTML attribute names whose JSX name differs (React's names for them).
const JSX_NAMES = {
  accesskey: 'accessKey', cellpadding: 'cellPadding', cellspacing: 'cellSpacing', colspan: 'colSpan',
  datetime: 'dateTime', for: 'htmlFor', hreflang: 'hrefLang', maxlength: 'maxLength', readonly: 'readOnly',
  rowspan: 'rowSpan', srcset: 'srcSet', tabindex: 'tabIndex', usemap: 'useMap',
};
const LEFT_OUT_ATTRIBUTES = new Set(['class', 'style']);

const TAG = /^<(\/?)([A-Za-z][A-Za-z0-9-]*)((?:\s+[A-Za-z_:][-A-Za-z0-9_:.]*(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/;
const ATTRIBUTE = /([A-Za-z_:][-A-Za-z0-9_:.]*)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s"'=<>`]+))?/g;
const AUTOLINK = /^<(?:[A-Za-z][A-Za-z0-9+.-]{1,31}:[^\s<>]*|[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*)>/;

// A tag as JSX: closed if HTML leaves it open, its attributes quoted and named as JSX names them.
function jsxTag(closing, name, attributes, selfClosing) {
  if (closing) return `</${name}>`;
  const kept = [];
  for (const [, attribute, value] of attributes.matchAll(ATTRIBUTE)) {
    const lower = attribute.toLowerCase();
    if (LEFT_OUT_ATTRIBUTES.has(lower)) continue;
    const jsxName = JSX_NAMES[lower] || attribute;
    if (value === undefined) kept.push(jsxName);
    else if (value[0] === '"' || value[0] === "'") kept.push(`${jsxName}=${value}`);
    else kept.push(`${jsxName}="${value}"`);
  }
  const close = selfClosing || VOID_TAGS.has(name) ? ' />' : '>';
  return `<${name}${kept.length ? ` ${kept.join(' ')}` : ''}${close}`;
}

// The text of a line outside its held parts, made readable as MDX 1. `inHtml` is true in a line
// MDX 1 reads as HTML, where it reads the text as JSX, so braces and a "<" that starts no tag are
// written as entities there.
function mdx1Text(text, inHtml, where) {
  let out = '';
  let at = 0;
  while (at < text.length) {
    const rest = text.slice(at);
    const char = text[at];
    if (char === '<') {
      if (out.endsWith('](') && /^<[^<>\n]*>/.test(rest)) {
        // A link's address in angle brackets, [text](<an address>): kept.
        const length = rest.indexOf('>') + 1;
        out += rest.slice(0, length);
        at += length;
        continue;
      }
      const autolink = !inHtml && rest.match(AUTOLINK);
      if (autolink) {
        out += autolink[0];
        at += autolink[0].length;
        continue;
      }
      const tag = rest.match(TAG);
      if (tag) {
        const [whole, closing, name, attributes, selfClosing] = tag;
        const lower = name.toLowerCase();
        if (SHOWN_TAGS.has(lower)) {
          // In lower case: JSX reads a tag that starts with a capital as a component.
          out += jsxTag(closing, lower, attributes, selfClosing);
        } else if (TEXT_TAGS.has(lower)) {
          out += `&lt;${whole.slice(1)}`;
        } else {
          notes.push(`${where} holds ${whole}, which GitHub does not show; it is left out here too`);
        }
        at += whole.length;
        continue;
      }
      // A tag that goes on past the end of its line: the conversion reads one line at a time, so
      // it would show the tag as text where GitHub draws it.
      if (/^<\/?[A-Za-z][A-Za-z0-9-]*(?=[\s/]|$)/.test(rest) && !rest.includes('>')) {
        fail(`${where}: the tag ${rest.trim().split(/\s/)[0]} goes on to the next line, which the site cannot convert. Write the whole tag on one line.`);
      }
      // Any other "<" is text, which MDX 1 reads as GitHub does, outside HTML.
      out += inHtml ? '&lt;' : char;
      at++;
      continue;
    }
    if (inHtml && (char === '{' || char === '}')) {
      out += char === '{' ? '&#123;' : '&#125;';
      at++;
      continue;
    }
    out += char;
    at++;
  }
  return out;
}

// Makes one page readable as MDX 1, and rewrites its links (see the first lines of this file).
// Its held parts (code and comments) are left as they are. Every line stays a line, so that a
// line of the result is the same line of the page.
function convert(text, page, context) {
  const github = asGithub.parse(text);
  const held = heldParts(text, github);
  const htmlLines = new Set(); // the lines MDX 1 reads as HTML
  const codeLines = new Set(); // the first lines of blocks MDX 1 reads as import or export
  walk(asMdx.parse(text), (node, parent) => {
    const {start, end} = node.position || {};
    if (node.type === 'jsx' && BLOCK_PARENTS.has(parent?.type)) for (let line = start.line; line <= end.line; line++) htmlLines.add(line);
    if (node.type === 'esSyntax') codeLines.add(start.line);
  });
  let offset = 0;
  const converted = text
    .split('\n')
    .map((line, index) => {
      const start = offset;
      offset += line.length + 1;
      const number = index + 1;
      const inHtml = htmlLines.has(number);
      const safe = outsideHeld(line, start, held, (part) =>
        rewriteLinks(part, page, context, inHtml).replace(/\u0000\d+\u0000|[^\u0000]+/g, (piece) =>
          piece.startsWith('\u0000') ? piece : mdx1Text(piece, inHtml, `${page}:${number}`),
        ),
      );
      // MDX 1 reads a block that starts with import or export as code.
      if (!codeLines.has(number)) return safe;
      return safe.replace(/^(?:(i)(mport)|(e)(xport))/, (whole, i, mport, e, xport) => (i ? `&#105;${mport}` : `&#101;${xport}`));
    })
    .join('\n');
  check(converted, github, text, page);
  return {text: converted, description: firstParagraph(github)};
}

// ---------- The check ----------

// Markdown GitHub reads, which MDX 1 would show as typed in a line it reads as HTML.
const INLINE_MARKDOWN = new Set(['inlineCode', 'emphasis', 'strong', 'delete', 'link', 'image', 'linkReference', 'imageReference', 'footnoteReference', 'break']);
const BLOCK_MARKDOWN = new Set(['code', 'heading', 'list', 'listItem', 'blockquote', 'table', 'thematicBreak', 'definition', 'footnoteDefinition']);
const MARKDOWN_NAMES = {
  inlineCode: 'a code span', emphasis: 'emphasis', strong: 'bold', delete: 'a strikethrough', link: 'a link', image: 'a picture',
  linkReference: 'a link', imageReference: 'a picture', footnoteReference: 'a footnote', break: 'a line break', code: 'a code block',
  heading: 'a heading', list: 'a list', listItem: 'a list', blockquote: 'a quote', table: 'a table', thematicBreak: 'a rule',
  definition: 'a link definition', footnoteDefinition: 'a footnote',
};
const TAGS = /<(\/?)([A-Za-z][A-Za-z0-9.:-]*)(?:\s+[A-Za-z_:][-A-Za-z0-9_:.]*(?:\s*=\s*(?:"[^"]*"|'[^']*'|\{[^}]*\}|[^\s"'=<>`]+))?)*\s*(\/?)>/g;
const COMMENTS = /<!--[\s\S]*?-->/g;
const before = (a, b) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
const point = (p) => [p.line, p.column];

// Reads a page as MDX 1 will, after the changes above, and stops where it would not show the
// words GitHub shows, or could not be read at all.
function check(converted, github, original, page) {
  const lengths = original.split('\n').map((line) => line.length);
  const tree = asMdx.parse(converted);
  walk(tree, (node, parent) => {
    if (node.type === 'esSyntax') {
      fail(`${page}:${node.position.start.line}: MDX 1 would read this block as code, as it starts with import or export`);
    }
    if (node.type !== 'jsx') return;
    const line = node.position.start.line;
    const value = node.value.replace(COMMENTS, (comment) => comment.replace(/[^\n]/g, ''));
    if (BLOCK_PARENTS.has(parent.type)) {
      if (/^\s*<!--/.test(node.value) && !/-->\s*$/.test(node.value)) {
        fail(`${page}:${node.position.end.line}: text after "-->" on the line that ends a comment, which MDX 1 cannot read. Put it on a line of its own.`);
      }
      if (node.value.trimStart().indexOf('<!--') > 0) {
        fail(`${page}:${line}: a comment inside HTML, which MDX 1 cannot read. Give the comment lines of its own, with a blank line before and after.`);
      }
      // What GitHub reads in the same lines.
      const from = point(node.position.start);
      const to = [node.position.end.line, lengths[node.position.end.line - 1] + 1];
      walk(github, (other) => {
        if (!other.position) return;
        const start = point(other.position.start);
        const end = point(other.position.end);
        const overlaps = before(start, to) && before(from, end);
        const contains = !before(from, start) && !before(end, to);
        if (overlaps && (INLINE_MARKDOWN.has(other.type) || (BLOCK_MARKDOWN.has(other.type) && !contains))) {
          const tag = (node.value.trimStart().match(/^<\/?[^\s>]*/) || ['<'])[0];
          const lines = node.position.end.line === line ? `line ${line}` : `lines ${line} to ${node.position.end.line}`;
          fail(
            `${page}:${line}: MDX 1 reads ${lines} as HTML, as line ${line} starts with ${tag}>, ` +
              `and would show the Markdown there as typed (${MARKDOWN_NAMES[other.type] || other.type}, line ${other.position.start.line}), ` +
              'where GitHub reads it. Start the line with text, or give the HTML lines of its own, with a blank line before and after.',
          );
        }
      });
    }
    // Braces outside the quoted values of tags, which MDX 1 would read as code.
    if (/[{}]/.test(value.replace(/<[^>]*>/g, (tag) => tag.replace(/"[^"]*"|'[^']*'/g, '""')))) {
      fail(`${page}:${line}: braces in HTML (${node.value.split('\n')[0]}), which MDX 1 would read as code`);
    }
  });
  // MDX 1 writes a page as one piece of JSX: a tag has to close in the paragraph, or in the run
  // of HTML blocks, where it opens.
  walk(tree, (node) => {
    const open = [];
    for (const child of node.children || []) {
      if (child.type !== 'jsx') continue;
      const value = child.value.replace(COMMENTS, (comment) => comment.replace(/[^\n]/g, ''));
      for (const tag of value.matchAll(TAGS)) {
        const [whole, closing, name, selfClosing] = tag;
        if (selfClosing || VOID_TAGS.has(name.toLowerCase())) continue;
        const line = child.position.start.line + (value.slice(0, tag.index).match(/\n/g) || []).length;
        if (!closing) open.push({name, whole, line});
        else if (open.length && open[open.length - 1].name === name) open.pop();
        else fail(`${page}:${line}: ${whole} closes a tag that is not open in the same paragraph, or run of HTML blocks, so MDX 1 cannot read the page.`);
      }
    }
    if (open.length) {
      const {whole, line} = open[open.length - 1];
      fail(
        `${page}:${line}: ${whole} is not closed in the same paragraph, or run of HTML blocks, so MDX 1 cannot read the page, ` +
          `Close it in the same paragraph; or, to show it as text, write it in code (\`${whole}\`) or with &lt; (&lt;${whole.slice(1)}).`,
      );
    }
  });
  // Anything else MDX 1 cannot read: the page is compiled with MDX 1 itself.
  try {
    mdx.sync(converted, {filepath: page});
  } catch (error) {
    const message = String(error.message).split('\n')[0].replace(/^unknown: /, '');
    fail(`${page}: MDX 1 cannot read the page: ${message}`);
  }
}

// ---------- Front matter ----------

// A node's words: text and code as GitHub shows them, without the marks of links, code and
// emphasis; no tags, pictures or footnote marks.
const plain = (node) => (node.type === 'text' || node.type === 'inlineCode' ? node.value : node.type === 'break' ? ' ' : (node.children || []).map(plain).join(''));

// The page's first paragraph as plain text, on one line.
function firstParagraph(github) {
  for (const node of github.children) {
    const words = node.type === 'paragraph' ? plain(node).replace(/\s+/g, ' ').trim() : '';
    if (words) return words;
  }
  return null;
}

// The page's name in the sidebar, the breadcrumbs and "Previous" / "Next" goes into its front
// matter as sidebar_label, and its description as description, unless the page sets them.
function withFrontMatter(text, label, description) {
  const add = (head) =>
    (/^sidebar_label:/m.test(head) ? '' : `sidebar_label: ${JSON.stringify(label)}\n`) +
    (/^description:/m.test(head) || !description ? '' : `description: ${JSON.stringify(description)}\n`);
  if (text.startsWith('---\n')) {
    const end = text.indexOf('\n---', 3);
    if (end !== -1) {
      const head = text.slice(4, end + 1);
      return `---\n${add(head)}${head}${text.slice(end + 1)}`;
    }
  }
  return `---\n${add('')}---\n\n${text}`;
}

// The page without its front matter, as MDX 1 is given it, and the number of lines before it,
// so that a line of the rest is still named by its line in the page.
function withoutFrontMatter(text) {
  if (text.startsWith('---\n')) {
    const end = text.indexOf('\n---', 3);
    if (end !== -1) {
      const close = text.indexOf('\n', end + 1);
      const at = close === -1 ? text.length : close + 1;
      return {head: text.slice(0, at), body: text.slice(at)};
    }
  }
  return {head: '', body: text};
}

// ---------- Run ----------

let building = null; // the folder the docs are written into, renamed to wattplane-docs at the end
try {
  const {dir, repository} = await source();
  const files = listFiles(dir).filter((file) => !leftOut(file));
  const pages = new Set(files.filter((file) => PAGE.test(file)));
  const wanted = pagesOfMap();

  const missing = [...wanted.keys()].filter((file) => !pages.has(file));
  if (missing.length) {
    fail(`pages of wattplane-docs.map.json are missing from ${map.docsFolder}/: ${missing.join(', ')}`);
  }
  const unknown = [...pages].filter((file) => !wanted.has(file));
  if (unknown.length) {
    fail(
      `${map.docsFolder}/ holds pages that wattplane-docs.map.json does not know: ${unknown.join(', ')}. ` +
        'Add each to a group of the map, or to "leaveOut".',
    );
  }

  // Every page is worked out first, so that a fault leaves the folder as it was.
  if (!fs.existsSync(HOME_PAGE)) fail(`the docs home is missing: ${path.relative(ROOT, HOME_PAGE)}`);
  const home = fs.readFileSync(HOME_PAGE);
  const written = new Map();
  for (const file of pages) {
    const text = fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r\n?/g, '\n');
    // The front matter is left as it is; the lines before the page are kept as blank lines while
    // it is read, so that a line is named by its line in the file.
    const {head, body} = withoutFrontMatter(text);
    const padding = '\n'.repeat((head.match(/\n/g) || []).length);
    const page = convert(padding + body, file, {pages, dir, repository});
    written.set(file, withFrontMatter(head + page.text.slice(padding.length), wanted.get(file), page.description));
  }

  // Written into a folder beside wattplane-docs, which then takes its place, so that a fault
  // while writing leaves wattplane-docs as it was.
  building = fs.mkdtempSync(path.join(ROOT, '.wattplane-docs-'));
  for (const file of files) {
    const to = path.join(building, file);
    fs.mkdirSync(path.dirname(to), {recursive: true});
    if (written.has(file)) fs.writeFileSync(to, written.get(file));
    else fs.copyFileSync(path.join(dir, file), to);
  }
  fs.writeFileSync(path.join(building, 'index.mdx'), home);
  const old = `${building}-old`;
  if (fs.existsSync(OUT)) fs.renameSync(OUT, old);
  try {
    fs.renameSync(building, OUT);
  } catch (error) {
    if (fs.existsSync(old)) fs.renameSync(old, OUT);
    throw error;
  }
  building = null;
  fs.rmSync(old, {recursive: true, force: true});

  for (const note of notes) console.log(`fetch-wattplane-docs: note: ${note}`);
  const from = process.env.WATTPLANE_DOCS_DIR ? 'a local folder' : `${map.repo} at ${ref}`;
  console.log(`fetch-wattplane-docs: ${pages.size} pages and ${files.length - pages.size} other files in wattplane-docs/, from ${from}`);
} catch (error) {
  if (!(error instanceof Stop)) throw error;
  console.error(`fetch-wattplane-docs: ${error.message}`);
  process.exitCode = 1;
} finally {
  if (downloaded) fs.rmSync(downloaded, {recursive: true, force: true});
  if (building) fs.rmSync(building, {recursive: true, force: true});
}
