# baaz.dev

Docusaurus 2.4 site for BaaZ, deployed on Vercel. `npm ci`, `npm run build`, `npm run start` for a dev server. Pages are React components under `src/pages/`; the navbar and footer are the custom components in `src/components/Layout/`, not `docusaurus.config.js`. Redirects live in `vercel.json`.

## What the site says

BaaZ helps companies with power build distributed GPU compute on their own sites: the GPU pods, their power, cooling and noise, the racks and GPU systems, the network and Kubernetes platform, and the workloads, run as one fleet. One team covers all four layers (power and cooling, racks and GPU systems, network and platform, workloads). wattplane is BaaZ's open-source GPU power management software, in development. Services lists the four layers; Solutions holds GPU compute at energy sites (`/distributed-gpu-compute`) and networking for GPU clusters (`/networking`). BaaZ does not find sites or do groundwork: customers bring the site and the power. The full structure and page copy are in `SITE-REVAMP-SPEC.md`; build to it, do not improvise copy.

## Rules for every change

- No client is ever named: not in copy, blog posts, images, alt text, commit messages or PR descriptions. `scripts/client-check.mjs` runs before every build with the names supplied through the `CLIENT_NAMES` environment variable (comma-separated); the names never enter the repository.
- No other company or product is named as a comparison. Software we run or contribute to is named by its project name only.
- Contributions are "we contribute to", never "ours" or "our code". List only merged changes, each linked. The exception is the /open-source table, which also lists open pull requests, marked Open.
- No figures BaaZ cannot back with its own delivery: no utilization, speed-up, cost or fleet-size numbers, no "proven" or "in production" for the energy-sites work.
- No FAQ sections, no testimonials, no 'technologies we work with' lists. The five-stage lifecycle on the home and energy-sites pages is the only process graphic.
- Plain words: tunnel, not overlay; security chip, not TPM; its own lane on the router, not VLAN. The networking page is the exception: it uses its readers' terms (underlay, overlay, RDMA, SR-IOV, PFC, ECN).
- US spelling. Short sentences. No em dashes in headings. No exclamation marks.
- Existing URLs are never changed or removed without a 301 in `vercel.json`. Add every new page and every redirect to `scripts/seo-check.sh`.
- Every blog post carries exactly one of the tags `networking`, `energy-sites` or `archive`, a fixed `date`, its own `description` and a PNG `image`. `scripts/blog-check.mjs` enforces this before every build.
