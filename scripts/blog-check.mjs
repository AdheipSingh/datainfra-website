// Blog check, run before every build (package.json "prebuild").
//
// Fails the build when a post under blog/ lacks any of:
//   - exactly one of the door tags networking, energy-sites, archive
//   - a fixed `date:`
//   - a `description:` that no other post uses (over 160 characters warns)
//   - an `image:` that is a PNG under static/img/ and exists
//   - a card at static/img/blog/<slug>.svg, which the blog list loads by slug
//   - an entry in src/components/ArticleEndBlock/postIndex.js whose door is
//     the post's door tag
// No dependencies; reads the YAML front matter line by line (inline
// [a, b] or block "- a" tag lists, quoted or plain values).
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, basename } from "node:path";

const DOOR_TAGS = ["networking", "energy-sites", "archive"];
const DESCRIPTION_WARN = 160;

const walk = (d) =>
  readdirSync(d).flatMap((n) => {
    const p = join(d, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const unquote = (t) => t.trim().replace(/^"(.*)"$/s, "$1").replace(/^'(.*)'$/s, "$1");

function frontMatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const lines = m[1].split(/\r?\n/);
  const fm = {};
  for (let i = 0; i < lines.length; i++) {
    const kv = lines[i].match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    const [, key, raw] = kv;
    if (key === "tags") {
      const inline = raw.match(/^\[(.*)\]\s*$/);
      if (inline) fm.tags = inline[1].split(",").map(unquote).filter(Boolean);
      else {
        fm.tags = [];
        while (i + 1 < lines.length && /^\s*-\s+/.test(lines[i + 1])) fm.tags.push(unquote(lines[++i].replace(/^\s*-\s+/, "")));
      }
    } else {
      fm[key] = unquote(raw);
    }
  }
  return fm;
}

// url -> door, from the related-reading index.
const indexText = readFileSync("src/components/ArticleEndBlock/postIndex.js", "utf8");
const indexDoor = new Map();
for (const m of indexText.matchAll(/\{[^{}]*?url:\s*"([^"]+)"[^{}]*?door:\s*"([^"]+)"[^{}]*?\}/gs)) indexDoor.set(m[1], m[2]);

const posts = walk("blog").filter((f) => /\.mdx?$/.test(f));
const bad = [];
const warn = [];
const descriptions = new Map();

for (const f of posts) {
  const fm = frontMatter(readFileSync(f, "utf8"));
  const slug = fm.slug || basename(f).replace(/\.mdx?$/, "");

  const doors = (fm.tags || []).filter((t) => DOOR_TAGS.includes(t));
  if (doors.length !== 1) bad.push(`${f}: carries ${doors.length} of the tags ${DOOR_TAGS.join(", ")}, needs exactly one`);

  if (!fm.date) bad.push(`${f}: no date`);

  if (!fm.description) bad.push(`${f}: no description`);
  else {
    if (descriptions.has(fm.description)) bad.push(`${f}: description also used by ${descriptions.get(fm.description)}`);
    else descriptions.set(fm.description, f);
    if (fm.description.length > DESCRIPTION_WARN) warn.push(`${f}: description is ${fm.description.length} characters, over ${DESCRIPTION_WARN}`);
  }

  if (!fm.image) bad.push(`${f}: no image`);
  else if (!/^\/img\/.+\.png$/.test(fm.image)) bad.push(`${f}: image ${fm.image} is not a PNG under static/img/`);
  else if (!existsSync(join("static", fm.image))) bad.push(`${f}: image ${fm.image} does not exist`);

  if (!existsSync(join("static/img/blog", `${slug}.svg`))) bad.push(`${f}: no card at static/img/blog/${slug}.svg`);

  const door = indexDoor.get(`/blog/${slug}`);
  if (!door) bad.push(`${f}: no entry for /blog/${slug} in src/components/ArticleEndBlock/postIndex.js`);
  else if (doors.length === 1 && door !== doors[0]) bad.push(`${f}: postIndex.js door is ${door}, the post's tag is ${doors[0]}`);
}

for (const w of warn) console.warn(`blog-check: warning: ${w}`);
if (bad.length > 0) {
  console.error(`blog-check: ${bad.length} problem(s):`);
  for (const b of bad) console.error(`  ${b}`);
  process.exit(1);
}
console.log(`blog-check: ok, ${posts.length} posts.`);
