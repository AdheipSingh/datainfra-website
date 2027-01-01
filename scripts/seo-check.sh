#!/usr/bin/env bash
# usage: scripts/seo-check.sh https://baaz.dev   (or the vercel preview URL for status checks only; host checks need prod)
set -u
BASE="${1:-https://baaz.dev}"; fail=0
chk() { # url  expected-code-regex  [expected-redirect-prefix]
  local url="$1" want="$2" loc="${3:-}" out code red
  out=$(curl -s -o /dev/null -w '%{http_code}|%{redirect_url}' "$url"); code="${out%%|*}"; red="${out#*|}"
  if [[ "$code" =~ ^($want)$ ]] && { [[ -z "$loc" ]] || [[ "$red" == "$loc"* ]]; }; then echo "ok   $url -> $code ${red:+-> $red}"
  else echo "FAIL $url -> $code ${red:+-> $red}   (want $want ${loc:+-> $loc})"; fail=1; fi
}
echo "## status / redirects"
chk "$BASE/" 200
chk "$BASE/demo" 301 "$BASE/contact"
chk "$BASE/demo/" 301 "$BASE/contact"
chk "$BASE/about/" 308 "$BASE/about"
chk "$BASE/about" 200
chk "$BASE/networking" 200
chk "$BASE/services" 200
chk "$BASE/distributed-gpu-compute" 200
chk "$BASE/case-studies/rdma-kubernetes" 200
chk "$BASE/open-source" 200
chk "$BASE/partners" 200
chk "$BASE/contact" 200
chk "$BASE/blog" 200
chk "$BASE/blog/rss.xml" 200
chk "$BASE/blog/atom.xml" 200
chk "$BASE/blog/why-we-built-wattplane" 200
chk "$BASE/blog/getting-started-secondary-networks-kubernetes" 200
chk "$BASE/robots.txt" 200
chk "$BASE/llms.txt" 200
chk "$BASE/sitemap.xml" 200
chk "$BASE/no-such-page-xyz" 404
chk "$BASE/docs/developer-documentation" 404
echo "## retired and moved pages: 301 to their new address (spec section 3)"
while read -r from to; do
  chk "$BASE$from" 301 "$BASE$to"
  chk "$BASE$from/" 301 "$BASE$to"
done <<'EOF'
/services/ai-factory /networking#layers
/services/distributed-training /networking#traffic
/services/gpu-networking /networking
/services/gpu-kubernetes /networking#layers
/services/gpu-monitoring /networking
/case-studies /case-studies/rdma-kubernetes
/audit /networking#audit
/solutions /distributed-gpu-compute
/solutions/distributed-gpu-compute-energy-sites /distributed-gpu-compute
/energy /distributed-gpu-compute
/blog/archive /blog
/blog/centralised-control-planes-for-saas-infra-part-2 /blog/centralised-control-planes-for-saas-part-2
EOF
echo "## the old WattPlane console pictures: 301 to the one the page shows"
chk "$BASE/img/wattplane/console-1440.webp" 301 "$BASE/img/wattplane/result.png"
chk "$BASE/img/wattplane/console-2880.webp" 301 "$BASE/img/wattplane/result.png"
echo "## WattPlane: its page, its docs home and every page of wattplane-docs.map.json"
chk "$BASE/wattplane" 200
chk "$BASE/wattplane/" 308 "$BASE/wattplane"
chk "$BASE/wattplane/docs" 200
for id in $(node -e 'const m=require(process.argv[1]);const w=p=>p.flatMap(x=>[x.id,...w(x.under||[])]);console.log(m.groups.flatMap(g=>w(g.pages)).join(" "))' "$(cd "$(dirname "$0")/.." && pwd)/wattplane-docs.map.json"); do
  chk "$BASE/wattplane/docs/$id" 200
done
echo "## tag pages stay out of the index"
curl -s "$BASE/blog/tags/networking" | grep -q 'noindex' && echo "ok   $BASE/blog/tags/networking is noindex" || { echo "FAIL $BASE/blog/tags/networking has no noindex"; fail=1; }
if [[ "$BASE" == "https://baaz.dev" ]]; then
  chk "http://baaz.dev/" "301|308" "https://baaz.dev/"
  chk "https://www.baaz.dev/" "301|308" "https://baaz.dev/"
  chk "https://www.baaz.dev/networking" "301|308" "https://baaz.dev/networking"
fi
echo "## headers"
curl -sI "$BASE/" | grep -i 'x-robots-tag' && { echo "FAIL X-Robots-Tag present"; fail=1; } || echo "ok   no X-Robots-Tag"
gb=$(curl -s -o /dev/null -w '%{http_code}' -A "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" "$BASE/")
[[ "$gb" == "200" ]] && echo "ok   Googlebot UA -> 200" || { echo "FAIL Googlebot UA -> $gb"; fail=1; }
echo "## sitemap entries: 200, no redirect, exactly one self-canonical, robots meta shown"
while read -r u; do
  out=$(curl -s -o /tmp/p.html -w '%{http_code}|%{redirect_url}' "$u"); code="${out%%|*}"; red="${out#*|}"
  # Docusaurus writes attributes before rel/name (data-rh="true"), so match the tag, not its first bytes.
  can=$(grep -o '<link[^>]*rel="canonical"[^>]*>' /tmp/p.html | head -1 | sed 's/.*href="//;s/".*//')
  n=$(grep -o '<link[^>]*rel="canonical"' /tmp/p.html | wc -l | tr -d ' ')
  rob=$(grep -o '<meta[^>]*name="robots"[^>]*>' /tmp/p.html | head -1)
  if [[ "$code" == "200" && -z "$red" && "$can" == "$u" && "$n" == "1" ]]; then echo "ok   $u ${rob}"; else echo "FAIL $u code=$code red=$red canonical=$can n=$n"; fail=1; fi
done < <(curl -s "$BASE/sitemap.xml" | grep -o '<loc>[^<]*</loc>' | sed 's/<[^>]*>//g')
exit $fail
