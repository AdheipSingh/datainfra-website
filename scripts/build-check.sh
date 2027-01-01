#!/usr/bin/env bash
# Checks the built site. Usage: npm run build && scripts/build-check.sh
# Prints one FAIL line per problem and exits 1 if there is any.
set -u
B="${1:-build}"; fail=0
bad() { echo "FAIL $*"; fail=1; }
robots() { grep -o '<meta[^>]*name="robots"[^>]*>' "$1"; }
# Pages that belong in the index: everything except the 404 page and tag pages.
PAGES=$(ls "$B"/*.html "$B"/blog/*.html "$B"/case-studies/*.html | grep -v -e '/404\.html$' -e '/blog/tags\.html$')
# The WattPlane docs: the docs home and one page for each page of wattplane-docs.map.json.
DOCS=$(ls "$B"/wattplane/docs.html "$B"/wattplane/docs/*.html 2>/dev/null)
MAP="$(cd "$(dirname "$0")/.." && pwd)/wattplane-docs.map.json"
n=$(node -e 'const m = require(process.argv[1]); const count = (ps) => ps.reduce((n, p) => n + 1 + count(p.under || []), 0); console.log(1 + m.groups.reduce((n, g) => n + count(g.pages), 0))' "$MAP")
[ "$(echo "$DOCS" | grep -c .)" -eq "$n" ] || bad "the WattPlane docs are not the $n pages of wattplane-docs.map.json"
[ "$(grep -o '<loc>[^<]*/wattplane/docs[/<][^<]*' "$B/sitemap.xml" | wc -l)" -eq "$n" ] || bad "the sitemap does not hold the $n WattPlane docs addresses"
grep -q '<loc>https://baaz.dev/wattplane</loc>' "$B/sitemap.xml" || bad "/wattplane is not in the sitemap"
# Their stylesheet (src/css/wattplane-docs.css) is scoped to the class plugin-id-wattplane: every
# docs page carries it, and no other page does.
for f in $DOCS; do grep -q '<html[^>]*plugin-id-wattplane' "$f" || bad "no plugin-id-wattplane on $f"; done
for f in $PAGES; do grep -q '<html[^>]*plugin-id-wattplane' "$f" && bad "plugin-id-wattplane on $f"; done
# Each docs page has one breadcrumb list, the JSON-LD of src/theme/Root.js, and no microdata.
for f in $DOCS; do
  [ "$(grep -o '"@type":"BreadcrumbList"' "$f" | wc -l)" -eq 1 ] || bad "not one BreadcrumbList on $f"
  grep -q 'itemtype="https://schema.org/BreadcrumbList"' "$f" && bad "breadcrumb microdata on $f"
done
PAGES="$PAGES $DOCS"

# Tag pages and the tag index: one robots tag, and it says noindex, follow.
for f in "$B"/blog/tags.html "$B"/blog/tags/*.html; do
  { [ "$(robots "$f" | wc -l)" -eq 1 ] && robots "$f" | grep -q 'content="noindex, follow"'; } || bad "robots tag on $f"
  grep -q '"@type":"BlogPosting"' "$f" && bad "BlogPosting markup on list page $f"
done
grep -q '"@type":"BlogPosting"' "$B/blog.html" && bad "BlogPosting markup on $B/blog.html"
# The 404 page is noindex. The archive page is not built.
robots "$B/404.html" | grep -q 'content="noindex"' || bad "404 page is indexable"
[ ! -e "$B/blog/archive.html" ] || bad "/blog/archive is still built"

for f in $PAGES; do
  # One robots tag saying index, follow. One h1. A PNG social image. No inlined image.
  { [ "$(robots "$f" | wc -l)" -eq 1 ] && robots "$f" | grep -q 'content="index, follow"'; } || bad "robots tag on $f"
  [ "$(grep -o '<h1' "$f" | wc -l)" -eq 1 ] || bad "$f does not have exactly one h1"
  grep -q 'property="og:image" content="[^"]*\.png"' "$f" || bad "og:image is not a PNG on $f"
  grep -q 'src="data:image' "$f" && bad "inlined image in $f"
  # The old banner and the link to a page that never existed are gone.
  grep -qF 'BaaZ now specializes' "$f" && bad "old banner text in $f"
  grep -qF 'saas-infra-part-2' "$f" && bad "dead link in $f"
  grep -qF '{/<em>' "$f" && bad "an MDX comment shows as text in $f"
  # No FAQ sections (CLAUDE.md), and not the 17 Nov positioning line.
  grep -q 'FAQPage' "$f" && bad "FAQPage markup in $f"
  grep -qiE '<h[1-6][^>]*>[[:space:]]*(FAQs?|Frequently asked questions|Common questions)\b' "$f" && bad "FAQ heading in $f"
  grep -qF 'designs GPU data centers' "$f" && bad "old positioning line in $f"
done
# No two indexable pages share a description.
dup=$(grep -oh '<meta[^>]*name="description"[^>]*>' $PAGES | sort | uniq -d)
[ -z "$dup" ] || bad "shared description: $dup"
# No site-wide keywords tag.
grep -q 'name="keywords"' "$B/index.html" && bad "keywords tag on the home page"
# The stylesheet does not point at hashed copies of the fonts.
grep -q 'woff2' "$B"/assets/css/*.css && bad "font url inside the built css"
# The /services layer links land on an element without JavaScript.
for id in bare-metal-and-gpu-systems network-and-platform workloads; do
  grep -q "id=\"$id\"" "$B/services.html" || bad "/services#$id has no element"
done
# Headline words are separated.
grep -q 'cluster,</span> <span' "$B/networking.html" || bad "networking headline runs together"

[ "$fail" -eq 0 ] && echo "build-check: ok"
exit "$fail"
