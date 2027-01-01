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
//        so that a private repository can be read
//
// What it does to the pages:
//   - leaves out what the map names under "leaveOut": the index, which the site's own docs home
//     replaces, and dev/
//   - adds `sidebar_label`, the page's name in the map, to each page's front matter
//   - turns links to a page into the page's address on the site (/wattplane/docs/concepts),
//     links that leave docs/ into links to the repository at the same tag, links to the index
//     into links to the site's docs home, and links to dev/ into links to the repository
//   - makes each page readable as MDX 1, which is how this site (Docusaurus 2) reads every .md
//     file, without changing a word of it. Only what MDX 1 cannot read is changed, outside code
//     blocks and code spans, so that the page shows the text GitHub shows:
//       <br> and other tags HTML leaves open       closed, as <br/>
//       HTML attributes JSX does not know          given their JSX names (colspan -> colSpan);
//                                                  class and style are left out, as GitHub does
//       attribute values without quotes            put in quotes
//       a tag GitHub does not show (<release>)     left out, as GitHub does, with a note
//       a tag GitHub shows as text (<script>)      written with &lt;
//       braces inside an HTML block                written &#123; and &#125;
//       a line that starts with import or export   its first letter written as an entity
//     What MDX 1 reads as GitHub does is left as it is: braces in a sentence, an address in
//     angle brackets (<https://...>), a "<" that starts no tag, and HTML comments.
//   - copies the site's own docs home in as index.mdx
//
// It stops the build with an error that says why, and leaves ./wattplane-docs as it was, when a
// page of the map is missing, when docs/ holds a page the map does not know, or when a page links
// to a page that is not there.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'wattplane-docs');
const HOME_PAGE = path.join(ROOT, 'src', 'wattplane', 'docs-home.mdx');
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'wattplane-docs.map.json'), 'utf8'));
const ref = fs.readFileSync(path.join(ROOT, 'wattplane-docs.ref'), 'utf8').trim();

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

// The repository's docs/ folder: a local folder, or a download from GitHub.
async function source() {
  const local = process.env.WATTPLANE_DOCS_DIR;
  if (local) {
    const dir = path.resolve(local);
    if (!fs.existsSync(dir)) fail(`WATTPLANE_DOCS_DIR does not exist: ${dir}`);
    console.log(`fetch-wattplane-docs: reading ${dir}`);
    return dir;
  }
  if (typeof fetch !== 'function') fail('the download needs Node 18 or later');
  const token = process.env.WATTPLANE_DOCS_TOKEN;
  const url = token
    ? `https://api.github.com/repos/${map.repo}/tarball/${encodeURIComponent(ref)}`
    : `https://codeload.github.com/${map.repo}/tar.gz/refs/tags/${encodeURIComponent(ref)}`;
  const headers = {'User-Agent': 'baaz-site-build'};
  if (token) {
    headers.Accept = 'application/vnd.github+json';
    headers.Authorization = `Bearer ${token}`;
  }
  console.log(`fetch-wattplane-docs: downloading ${map.repo} at ${ref} from ${new URL(url).host}`);
  let response;
  try {
    response = await fetch(url, {headers, redirect: 'follow', signal: AbortSignal.timeout(120000)});
  } catch (error) {
    fail(`the download of ${map.repo} at ${ref} failed: ${error.cause?.message || error.message}`);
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
  return dir;
}

// ---------- Code blocks and code spans ----------

// Calls `change` on each line outside fenced code blocks, with the line number and whether the
// line opens a block (the first line after a blank one).
function eachLineOutsideFences(text, change) {
  let fence = null;
  let previousBlank = true;
  return text
    .split('\n')
    .map((line, index) => {
      const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
      if (fenceMatch) {
        // A fence closes on a line of the same character, at least as long, with nothing after it.
        if (!fence) fence = fenceMatch[1];
        else if (fenceMatch[1][0] === fence[0] && fenceMatch[1].length >= fence.length && !line.trim().slice(fenceMatch[1].length)) fence = null;
        previousBlank = !fence; // the line after a code block opens a block
        return line;
      }
      if (fence) return line;
      const changed = change(line, index + 1, previousBlank);
      previousBlank = line.trim() === '';
      return changed;
    })
    .join('\n');
}

// Splits a line into code spans, which are left as they are, and the text between them.
// A code span is a run of backticks, its content, and a run of the same length.
function splitCode(line) {
  const parts = [];
  let at = 0;
  let text = '';
  while (at < line.length) {
    if (line[at] === '`') {
      let run = 1;
      while (line[at + run] === '`') run++;
      const ticks = '`'.repeat(run);
      let end = line.indexOf(ticks, at + run);
      while (end !== -1 && line[end + run] === '`') {
        let skip = end;
        while (line[skip] === '`') skip++;
        end = line.indexOf(ticks, skip);
      }
      if (end === -1) {
        text += ticks;
        at += run;
        continue;
      }
      if (text) parts.push({code: false, text});
      text = '';
      parts.push({code: true, text: line.slice(at, end + run)});
      at = end + run;
    } else {
      text += line[at];
      at++;
    }
  }
  if (text) parts.push({code: false, text});
  return parts;
}

// Applies `change` to the text of a line outside its code spans. The code spans are set aside
// and put back, so that `change` can still see where they were (a code span may be the text of
// a link, as in [`examples/ems`](../examples/ems/)).
function outsideCodeSpans(line, change) {
  const spans = [];
  const held = splitCode(line)
    .map((part) => {
      if (!part.code) return part.text;
      spans.push(part.text);
      return `\u0000${spans.length - 1}\u0000`;
    })
    .join('');
  return change(held).replace(/\u0000(\d+)\u0000/g, (whole, index) => spans[Number(index)]);
}

// ---------- Links ----------

const repoUrl = (repoPath) => `https://github.com/${map.repo}/blob/${ref}/${repoPath}`;
const rawUrl = (repoPath) => `https://raw.githubusercontent.com/${map.repo}/${ref}/${repoPath}`;
const isAbsolute = (target) => /^([a-z][a-z0-9+.-]*:|\/\/|\/)/i.test(target);

// Where a link of a page leads: to a page or file of the docs (kept as it is), to the docs home,
// or to the repository.
function resolveTarget(target, page, pages, {raw = false} = {}) {
  // An address in angle brackets, [text](<address>), is resolved without them and kept in them.
  if (/^<.*>$/.test(target)) return `<${resolveTarget(target.slice(1, -1), page, pages, {raw})}>`;
  if (isAbsolute(target) || target.startsWith('#')) return target;
  const hashAt = target.indexOf('#');
  const file = hashAt === -1 ? target : target.slice(0, hashAt);
  const hash = hashAt === -1 ? '' : target.slice(hashAt);
  const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(page), file));
  if (resolved.startsWith('../')) {
    const repoPath = resolved.replace(/^(\.\.\/)+/, '').replace(/\/$/, '');
    return (raw ? rawUrl(repoPath) : repoUrl(repoPath)) + hash;
  }
  if (resolved === 'README.md') return map.route;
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

// Rewrites the links of one page. Code blocks and code spans are left as they are.
function rewriteLinks(text, page, pages) {
  return eachLineOutsideFences(text, (line) =>
    outsideCodeSpans(line, (held) =>
      held
        // ![alt](target), [text](target) and [text](target "title")
        .replace(/(!?)(\[[^\]]*\]\()([^)\s]+)((?:\s+"[^"]*")?\))/g, (whole, bang, open, target, close) =>
          `${bang}${open}${bracketed(bang ? resolvePicture(target, page) : resolveTarget(target, page, pages))}${close}`)
        // [label]: target (not a footnote)
        .replace(/^(\s*\[(?!\^)[^\]]+\]:\s*)(\S+)/, (whole, open, target) => `${open}${resolveTarget(target, page, pages)}`)
        // href="target" in HTML
        .replace(/(\shref=")([^"]+)(")/g, (whole, open, target, close) => `${open}${resolveTarget(target, page, pages)}${close}`)
        // src="target" and srcset="target" in HTML: the site does not build these in,
        // so they are read from the repository
        .replace(/(\s(?:src|srcset)=")([^"]+)(")/g, (whole, open, target, close) =>
          `${open}${resolveTarget(target, page, pages, {raw: true})}${close}`),
    ),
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

// The text of a line outside its code spans, made readable as MDX 1. `inHtml` is true inside an
// HTML block, where MDX 1 reads the text as JSX, so braces are written as entities there.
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
      if (rest.startsWith('<!--')) {
        // An HTML comment, which MDX 1 reads: kept, to its end on this line or the next ones.
        const end = rest.indexOf('-->');
        const length = end === -1 ? rest.length : end + 3;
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
      // Any other "<" is text, which MDX 1 reads as GitHub does.
      out += char;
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

// Makes one page readable as MDX 1 (see the first lines of this file). Code blocks and code spans
// are left as they are.
function mdx1Safe(text, page) {
  let inHtml = false; // inside an HTML block, which lasts to the next blank line
  let inComment = false; // inside an HTML comment that runs over more than one line
  return eachLineOutsideFences(text, (line, number, opensBlock) => {
    if (line.trim() === '') {
      inHtml = false;
      return line;
    }
    if (inComment) {
      if (line.includes('-->')) inComment = false;
      return line;
    }
    if (opensBlock) {
      const start = line.match(/^ {0,3}<\/?([A-Za-z][A-Za-z0-9-]*)/);
      inHtml = Boolean(start && SHOWN_TAGS.has(start[1].toLowerCase()));
    }
    let safe = outsideCodeSpans(line, (held) => {
      const lastComment = held.lastIndexOf('<!--');
      if (lastComment !== -1 && !held.slice(lastComment).includes('-->')) inComment = true;
      return held.replace(/\u0000\d+\u0000|[^\u0000]+/g, (piece) =>
        piece.startsWith('\u0000') ? piece : mdx1Text(piece, inHtml, `${page}:${number}`),
      );
    });
    // MDX 1 reads a block that starts with import or export as code.
    if (opensBlock) safe = safe.replace(/^(?:(i)(mport)|(e)(xport))(?=\s|$)/, (whole, i, mport, e, xport) => (i ? `&#105;${mport}` : `&#101;${xport}`));
    return safe;
  });
}

// ---------- Front matter ----------

// The page's name in the sidebar, the breadcrumbs and "Previous" / "Next" goes into its front
// matter as sidebar_label, unless the page sets one.
function withFrontMatter(text, label) {
  const add = (head) => (/^sidebar_label:/m.test(head) ? '' : `sidebar_label: ${JSON.stringify(label)}\n`);
  if (text.startsWith('---\n')) {
    const end = text.indexOf('\n---', 3);
    if (end !== -1) {
      const head = text.slice(4, end + 1);
      return `---\n${add(head)}${head}${text.slice(end + 1)}`;
    }
  }
  return `---\n${add('')}---\n\n${text}`;
}

// ---------- Run ----------

try {
  const dir = await source();
  const files = listFiles(dir).filter((file) => !leftOut(file));
  const pages = new Set(files.filter((file) => file.endsWith('.md')));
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
    written.set(file, withFrontMatter(mdx1Safe(rewriteLinks(text, file, pages), file), wanted.get(file)));
  }

  fs.rmSync(OUT, {recursive: true, force: true});
  for (const file of files) {
    const to = path.join(OUT, file);
    fs.mkdirSync(path.dirname(to), {recursive: true});
    if (written.has(file)) fs.writeFileSync(to, written.get(file));
    else fs.copyFileSync(path.join(dir, file), to);
  }
  fs.writeFileSync(path.join(OUT, 'index.mdx'), home);

  for (const note of notes) console.log(`fetch-wattplane-docs: note: ${note}`);
  const from = process.env.WATTPLANE_DOCS_DIR ? 'a local folder' : `${map.repo} at ${ref}`;
  console.log(`fetch-wattplane-docs: ${pages.size} pages and ${files.length - pages.size} other files in wattplane-docs/, from ${from}`);
} catch (error) {
  if (!(error instanceof Stop)) throw error;
  console.error(`fetch-wattplane-docs: ${error.message}`);
  process.exitCode = 1;
} finally {
  if (downloaded) fs.rmSync(downloaded, {recursive: true, force: true});
}
