# baaz.dev

Docusaurus 2.4 site for BaaZ, deployed on Vercel. `npm ci`, `npm run build`, `npm run start` for a dev server. Pages are React components under `src/pages/`; the navbar and footer are the custom components in `src/components/Layout/`, not `docusaurus.config.js`. Redirects live in `vercel.json`.

## What the site says

BaaZ runs two kinds of GPU compute: distributed GPU compute at energy sites (GPU pods placed where the power is, run as one fleet) and GPU clusters in racks (in a data center or on premises). BaaZ starts once the racks or pods are installed and takes them from bare metal to running models, in three layers: bare metal and GPU systems, network and platform, and workloads (training and inference). WattPlane is BaaZ's open-source GPU power management software. Don't say it is in development, and don't mention its license. Once its repository is public, the WattPlane page links to it and the title tag says open-source. Services lists the three layers; Solutions holds GPU compute at energy sites (`/distributed-gpu-compute`) and networking for GPU clusters (`/networking`). WattPlane has its own page (`/wattplane`). Data center planning, cooling and site management are partner-led: Services draws them as a dashed base under the three layers, and `/partners` names the partners. BaaZ does not find sites, design facilities, or handle power, cooling or noise at the site. Never write "one team" claims. The full structure and page copy are in `SITE-REVAMP-SPEC.md`; build to it, do not improvise copy.

## Rules for every change

- No client is ever named: not in copy, blog posts, images, alt text, commit messages or PR descriptions. `scripts/client-check.mjs` runs before every build with the names supplied through the `CLIENT_NAMES` environment variable (comma-separated); the names never enter the repository.
- No other company or product is named as a comparison. Software we run or contribute to is named by its project name only.
- Contributions are "we contribute to", never "ours" or "our code". List only merged changes, each linked. The exception is the /open-source table, which also lists open pull requests, marked Open.
- No figures BaaZ cannot back with its own delivery: no utilization, speed-up, cost or fleet-size numbers, no "proven" or "in production" for the energy-sites work.
- No FAQ sections, no testimonials, no 'technologies we work with' lists. The five-stage lifecycle on the home and energy-sites pages is the only process graphic.
- Plain words: tunnel, not overlay; security chip, not TPM; its own lane on the router, not VLAN. The networking page is the exception: it uses its readers' terms (underlay, overlay, RDMA, SR-IOV, PFC, ECN).
- Two search terms are allowed in title tags and meta descriptions only, never in headings or body copy: "behind-the-meter" on /distributed-gpu-compute, and "consulting" on /services. They are the words those pages' readers search.
- About names the founder: name and title, with a link to /open-source. No page lists credentials, memberships or past employers.
- Structured data names BaaZ once. Every block that refers to BaaZ points at `https://baaz.dev/#organization`, and the founder is `https://baaz.dev/#founder`. Don't write a second copy of the organization's details.
- US spelling. Short sentences. No em dashes in headings. No exclamation marks.
- Existing URLs are never changed or removed without a 301 in `vercel.json`. Add every new page and every redirect to `scripts/seo-check.sh`.
- Every blog post carries exactly one of the tags `networking`, `energy-sites` or `archive`, a fixed `date`, its own `description` and a PNG `image`. `scripts/blog-check.mjs` enforces this before every build.
