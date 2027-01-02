# baaz.dev: structure and page copy

*Spec for the site: ten pages plus the blog and the WattPlane docs (section 1). It describes the site as of 1 Jan 2027, after the dark redesign, the Services stack, the dropdown menu, the Partners page, the 23 Dec title, founder-line and structured-data changes, and the 25 Dec changes: who owns the hardware, what BaaZ sells and how it builds with open source; one home drawing for both kinds of GPU compute; the 26 Dec changes: an icon and a color for each row of the home drawing, the pictures of the What changes block, and icons in place of numbered labels; and the post Not a Data Center of 1 Jan 2027, the first drawn for the dark site, with a light version of each picture kept for a light mode; the post Why We Built WattPlane; Getting Started with Secondary Networks in Kubernetes, the first post by an author other than the founder; and WattPlane on the site, on 1 Jan 2027: its page at /wattplane, its docs at /wattplane/docs, fetched from its repository at each build, and the few places the site names it. Build notes for the coding agent are in section 7; known gaps between the rules and the site, and the owner's decisions that stand against them, are in section 9.*

*Rebuilt 16 Dec 2026 from the code. It replaces the 17 Nov version, which described an earlier site. A copy change starts here: change this file and the page in the same pull request, so the two never drift apart again.*

## 1. Positioning

**The line.** The home page H1: "We engineer distributed GPU compute at energy sites and GPU clusters in racks." Its lead: "You own the sites and the hardware. We do the engineering, from bare metal to running models. We build with open-source software and contribute to it." The lead's three sentences answer hardware, services and software, in that order.

**What BaaZ does.** BaaZ does the engineering for two kinds of GPU compute. It starts once the racks or pods are installed and takes them from bare metal to running models, in three layers. /services says: "In a data center or across energy sites. Bring us in for one layer, or for all three." /about says: "We build and run distributed GPU compute at energy sites and GPU clusters in racks, from bare metal to running models, for the companies that own them. Whoever you meet on the first call works on the project."

**Who owns what, and what BaaZ sells.** The customer owns the sites and the hardware. BaaZ sells engineering, not hardware and not software, and no page may read as if BaaZ rents out GPUs, sells hardware or sells software. So no page says BaaZ "runs" compute without saying whose it is: the home page says "You own the sites and the hardware", /about says "for the companies that own them", the footer says "on hardware you own", and the energy-sites H1 starts with "Your". For the same reason the menu and the footer have no Software group.

**Open source.** BaaZ builds with open-source software, contributes to it and writes only what is missing. The home page lead says so and links to /open-source. /services carries one line under the lead: "Built with open-source software we contribute to." /distributed-gpu-compute says it in its opening: "We build it with you, from open-source software we contribute to." /open-source opens with WattPlane, BaaZ's own open-source project, then lists the projects by layer, beside the changes we contributed, then every pull request.

**What BaaZ does not do.** BaaZ does not find sites, design facilities, or handle power, cooling or noise at the site. Partners lead data center planning, cooling and site management (see the partner-led base below). The power work reads the energy system and sets GPU power (the Power stage of /distributed-gpu-compute); it does not command the inverter or the battery. /partners puts it this way: "BaaZ takes installed GPUs from bare metal to running models. For the work around that, we bring in partners who do it every day."

**Two kinds of GPU compute.** These are the two cards on the home page:

- **Distributed GPU compute at energy sites** (label: a map pin, then DISTRIBUTED). "GPU pods placed where the power is. Many small sites, run as one fleet." Its page is /distributed-gpu-compute, called GPU compute at energy sites in the menu. That page's H1 is "Your GPU pods at energy sites, run as one fleet." and it runs in five stages: Bring-up, Connect, Power, Prove, Operate.
- **GPU clusters** (label: a rack, then RACKS). "In a data center or on premises. Installed racks taken to running training and inference." The card links to /services.

**Three layers**, the same in a rack or across sites. /services draws them as a stack, the home drawing lists them with what is built in each, and the home drawing and the footer link to each one:

- **Bare metal and GPU systems** (a chip, green). Bring-up, one baseline on every node, tested before go-live
- **Network and platform** (three linked nodes, the accent blue). Networking in clusters and between sites, Kubernetes on top
- **Workloads** (a play mark, violet). Training and inference, watched and kept healthy

**Icons, not numbers.** A layer, a stage or a card is never marked 01, 02, 03. Each has one icon and one color, and they follow it across the home drawing, /services and the five stages. The five stages: Bring-up (chip, green) · Connect (three linked nodes, the accent blue) · Power (bolt, amber) · Prove (a check in a disc, violet) · Operate (gear, rose). The first four take the color of the row of the home drawing they belong to; Operate comes after the build and has its own. The five stages stay ordered lists in the markup, on the home page and in the stage rail, so the order is still there for screen readers. The one exception is /networking: its 1, 2, 3 tie the rows of the traffic table to the marks in its drawing. The four points of /wattplane and the groups of the WattPlane docs home follow the same rule: each has an icon in a color of its own, and none has a number.

**GPU power control.** Not a fourth layer: it runs through all three. The home drawing gives it its own row under the three layers, in the energy color and tagged "Through every layer": "Link to the energy system · Limits per GPU · Energy metering". /services labels the dashed line through its stack "GPU power control / through every layer". The Power stage of /distributed-gpu-compute is the work itself.

**The partner-led base.** Under the three layers, /services draws a base with a dashed outline. Its labels are PARTNER-LED, "Site and cooling" and "Data center planning, cooling and chilling, site management". Partners lead this work, and /partners names them. On /services the base has its own section, "The site around the cluster.", with Link: See our partners (/partners).

**WattPlane.** BaaZ's GPU power management software. It is open source, at github.com/baazhq/wattplane. It has its own page, /wattplane (4.5), and its docs under /wattplane/docs (4.6). The docs pages are not in this repository: each build fetches them from WattPlane's repository at the tag in wattplane-docs.ref, and wattplane-docs.map.json is the one list of them. Their words are WattPlane's. They are not edited here and are not held to the site's copy rules below; the client-name check reads them too. WattPlane is the power layer of the energy-sites work: the work of the Power stage is done with it. It is delivered with that work and is not listed as a solution, so it is never under "Solutions for" and never in the footer's Solutions column. Nothing the site writes says how it is sold or priced or how it was tested, calls it early, new, beta or mature, or names its license. Outside the places below, the pages still describe the work in plain words: "GPU power control", "GPU power matched to each site's supply".

**Where the site names WattPlane.** Only in these places:

- Its page, /wattplane, and its docs, /wattplane/docs, with their title tags, descriptions and the page's share card, static/img/og-wattplane.png.
- The menu's Open source group, whose first entry is WattPlane (section 2), and the footer's Open source column, whose first link is WattPlane.
- One block at the top of /open-source (4.7), and the script there that sends the old address /open-source#wattplane to /wattplane.
- One sentence at the end of the Power card in the home page's lifecycle (4.1), and one in the Sets row of the Power stage of /distributed-gpu-compute (4.3). Each links the word WattPlane to /wattplane.
- The blog post Why We Built WattPlane (/blog/why-we-built-wattplane, 1 Jan 2027), which the owner asked for. It names WattPlane in its title, description, text and pictures, and links to WattPlane's public repository. So do its card and share image, its tag page /blog/tags/wattplane, and every place the blog lists or links its posts: the blog list, the other tag pages and the tag index, the feeds, the sitemap, the Related reading of the other energy-sites posts, and the Newer Post and Older Post links under each post.
- The data that goes with these pages: the BreadcrumbList names /wattplane "WattPlane" (src/theme/Root.js), and the site's script files carry the titles of these pages.

llms.txt was left as it was when WattPlane came onto the site, so it lists neither /wattplane nor the docs. The brief did not name it, and leaving it was the choice that changed least; the owner can add them.

**Solutions.** Two pages: GPU compute at energy sites (/distributed-gpu-compute) and Networking for GPU clusters (/networking). The offer on /networking is the GPU Cluster Audit on a cluster you already run, and the design and configuration of each kind of traffic's path, from the switches to the pods. Proof: the changes BaaZ has contributed to that stack, and the write-ups.

**Rules for every word on the site.**

- No client is ever named: not in copy, blog posts, images, alt text, commit messages or pull request descriptions. scripts/client-check.mjs runs before every build. It takes the names from the CLIENT_NAMES environment variable (comma-separated), so the names never enter the repository.
- No other company or product is named as a comparison. Software we run or contribute to is named by its project name only.
- Contributions are "we contribute to", never "ours" or "our code". List only merged changes, each linked. The one exception is /open-source: its pull request table also lists open pull requests, marked Open, and its layer table says how many are open.
- No figures BaaZ cannot back with its own delivery: no utilization, speed-up, cost or fleet-size numbers, and no "proven" or "in production" for the energy-sites work. The one exception is the WattPlane console's result picture, on /wattplane and in the WattPlane post: it shows a replayed day's own numbers, and the owner chose to keep them (section 9).
- Never write "one team" claims.
- WattPlane is named only in the places listed above, and never under "Solutions for". Don't say how it is sold or priced or how it was tested, don't call it early, new, beta or mature, and don't mention its license. The /wattplane page links to its repository, and its title tag says open-source.
- The WattPlane docs pages say what they say in WattPlane's repository. These rules are for the site's own words, so they do not apply to those pages; the client-name check still reads them.
- No FAQ sections, no testimonials, no "technologies we work with" lists. The one exception is /open-source, which lists by layer the open-source projects we build with, beside the changes we contributed. Add a project there only if we deploy it. The five-stage lifecycle on the home and energy-sites pages is the only process graphic. The energy-sites page also has two drawings that are not process graphics: the four-part picture of energy, hardware, software layer and services, and the day drawing in the Power stage, which is captioned as an illustration and shows no figures. The home drawing is not a process graphic either: it shows who owns what and the layers, with no steps. Nor are the four pictures of the home page's "What changes" block: they are illustrations with no words and no figures.
- Plain words. Tunnel, not overlay. Security chip, not TPM. Its own lane on the router, not VLAN. Power readings, not telemetry, when talking to the energy side. The networking page is the exception: it uses its readers' terms (underlay, overlay, RDMA, SR-IOV, PFC, ECN).
- Two search terms are allowed in title tags and meta descriptions only, never in headings or body copy: "behind-the-meter" on /distributed-gpu-compute, and "consulting" on /services. They are the words those pages' readers search.
- /about names the founder: name and title, with a link to /open-source. No page lists credentials, memberships or past employers.
- Structured data names BaaZ once. Every block that refers to BaaZ points at https://baaz.dev/#organization, and the founder is https://baaz.dev/#founder. Don't write a second copy of the organization's details.
- US spelling. Short sentences. No em dashes in headings. No exclamation marks. Nothing that reads as marketing.
- No numbered labels. A layer, a stage or a card carries its icon and color, never 01, 02, 03 (see "Icons, not numbers" above). /networking keeps its 1, 2, 3, which key its table to its drawing.
- Build to this spec. Do not improvise copy.
- An existing URL is never changed or removed without a 301 in vercel.json. Every new page and every redirect goes into scripts/seo-check.sh.
- Every blog post carries exactly one of the tags networking, energy-sites or archive, plus a fixed date, its own description and a PNG image. scripts/blog-check.mjs enforces this before every build.

## 2. Site map

| Page | URL | Job |
|---|---|---|
| Home | / | The line, with who owns what and a link to /open-source in the lead, and one drawing: what you own (GPU pods at energy sites, GPU clusters in racks), what we engineer (the three layers and GPU power control) and what you get. Then the two kinds of GPU compute, what changes at an energy site and the five-stage lifecycle, each linking to its page. One action: Talk to us (the opening also has a See the services button, to /services) |
| Services | /services | The three layers on a stack you can pull apart, the partner-led base under them, and a link to the energy-sites solution. One action: Talk to us |
| GPU compute at energy sites | /distributed-gpu-compute | Solution page, one for every kind of energy site: the software-layer line with the kinds of site and the four-part picture, the problem, the five stages from bring-up to operate, and what the fleet can sell. One action: Book a free assessment |
| Networking for GPU clusters | /networking | Networking landing page. One action: Book a GPU Cluster Audit |
| Case study | /case-studies/rdma-kubernetes | The RDMA write-up, without figures, linked from /networking |
| WattPlane | /wattplane | WattPlane's own page, under the WattPlane bar: what it does, a drawing of one WattPlane and three sites, four points, a replayed day with the console's result, and Built by BaaZ. Actions: Read the docs and View on GitHub in the opening, Talk to us at the end |
| WattPlane docs | /wattplane/docs | The docs home and the 17 pages of WattPlane's docs, under the WattPlane bar. The pages are fetched from WattPlane's repository at each build (4.6). The docs home ends with Talk to us, to /contact |
| Open source | /open-source | WattPlane, our own project, in one block at the top. Then the open-source projects we build with, by layer, beside the changes we contributed. Then one table of pull requests, merged and open, newest first, with three counters counted from the table |
| Partners | /partners | The partners BaaZ brings in for the work around the cluster (site management and cooling, observability), then Partner with BaaZ. One action: Connect with us (the booking page). Names, logos, leads and links live in the PARTNERS array in src/pages/partners/index.jsx |
| About | /about | Who we are, in one paragraph. One action: Talk to us |
| Contact | /contact | The H1 "Let's talk.", then the booking calendar with one line above it, and a LinkedIn link |
| Blog | /blog | GPU Infrastructure Blog: every post, with a search box and filter tabs. Every post is tagged networking, energy-sites or archive. New posts only on the first two topics. |

**Menu.** A sticky bar, 68 px tall, at the top of every page, including the blog and the 404 page. Left to right:

- The BaaZ mark, linking to the home page. It is the mark only, with no wordmark (/img/logo-mark-white.png). Screen readers hear "BaaZ home".
- Services (/services), a plain link.
- Solutions for, a dropdown of two entries, each with a line under its label: Energy sites, "Solar and battery, crypto mining, EV charging" (/distributed-gpu-compute) · GPU cluster networking, "Training, inference and developer traffic, each on its own path" (/networking). The label names who each solution is for. Energy sites is one solution for every kind of energy site: there is no page and no menu entry per kind.
- Open source, a dropdown built like Solutions for: two entries, each with a line under its label: WattPlane, "GPU power that follows the site" (/wattplane) · Projects and pull requests, "What we have contributed upstream" (/open-source). WattPlane is BaaZ's own open-source project, not a solution, so it is never under Solutions for.
- Company, a dropdown: About (/about) · Partners (/partners) · Blog (/blog).
- One button, at the right.

Contact is not in the menu; it is in the footer. The link for the current page is lit, and a dropdown's label is lit on any of its pages. An entry counts as current on its own address and on every address under it, so WattPlane and the Open source label are lit on /wattplane and on every page of the docs. A dropdown opens on click, tap, Enter or Space, and on hover with a mouse. It closes on Escape, a press outside it, focus leaving it, choosing an item, or a page change.

The button reads "Talk to us" by default and opens the booking page (https://cal.com/baazhq) in a new tab. Two pages set their own label, and both open the same booking page: /networking has "Book a GPU Cluster Audit" and /distributed-gpu-compute has "Book a free assessment". Every other page has Talk to us, including the blog and the 404 page.

On a phone: at 960 px wide and below, the links give way to a menu icon ("Open menu" / "Close menu"). A page with a long button label (over 14 characters, which today means /networking and /distributed-gpu-compute) switches earlier, at 1080 px and below. The open menu is a sheet under the bar. Services is its first link. The rest follow in the bar's order: the Solutions for group, the Open source group, then the Company group. Each group shows its label (Solutions for, Open source, Company) in small uppercase type, with its links below. The Solutions for and Open source links keep the line under their label. A short button stays in the top bar. A long one leaves the bar and becomes the first item of the sheet, full width, above Services. While the sheet is open the page does not scroll. The sheet closes on Escape, on choosing a link, when focus leaves the bar, or when the window grows past the phone width.

**Footer**, on every page.

- Brand block: the BaaZ mark (alt "BaaZ"), the line "Engineering for distributed GPU compute at energy sites and GPU clusters in racks, on hardware you own." and a small outlined Talk to us button that opens the booking page in a new tab.
- Four columns. They wrap on narrow screens.
  - **Services:** Bare metal and GPU systems (/services#bare-metal-and-gpu-systems) · Network and platform (/services#network-and-platform) · Training and inference (/services#workloads). Each one opens /services with that layer pulled out.
  - **Solutions:** GPU compute at energy sites (/distributed-gpu-compute) · Networking for GPU clusters (/networking)
  - **Open source:** WattPlane (/wattplane) · Projects and pull requests (/open-source) · GitHub (https://github.com/baazhq, new tab)
  - **Company:** About (/about) · Partners (/partners) · Blog (/blog) · Contact (/contact) · LinkedIn (https://linkedin.com/company/baazhq, new tab)
- Bottom line: "© 2026 BaaZ" on the left. The year is computed, so it is always the current year. On the right: "Engineering from India", then a GitHub icon and a LinkedIn icon linking to the same two addresses. Screen readers hear "GitHub" and "LinkedIn".
- Last comes the BaaZ mark, very large and faded (9% opacity), cut off at 150 px high. It is decorative and hidden from screen readers. So are the dot grid, the blue glow, the hairline along the top edge and the two rings in the top right corner behind the footer.

## 3. Retired pages and redirects

Every retired or moved URL returns a 301, with and without a trailing slash, so nothing indexed dies. Any retired page with real clicks in Google Search Console over the last three months can come back as a short page instead. Record the decision in this table.

| Retired or moved URL | 301 to | Search Console |
|---|---|---|
| /demo | /contact | |
| /services/ai-factory | /networking#layers | |
| /services/distributed-training | /networking#traffic | |
| /services/gpu-networking | /networking | |
| /services/gpu-kubernetes | /networking#layers | |
| /services/gpu-monitoring | /networking | |
| /case-studies | /case-studies/rdma-kubernetes | |
| /audit | /networking#audit | |
| /solutions | /distributed-gpu-compute | |
| /solutions/distributed-gpu-compute-energy-sites | /distributed-gpu-compute | |
| /energy (short link) | /distributed-gpu-compute | |
| /blog/archive | /blog | |
| /blog/centralised-control-planes-for-saas-infra-part-2 | /blog/centralised-control-planes-for-saas-part-2 | |
| /img/wattplane/console-1440.webp, /img/wattplane/console-2880.webp | /img/wattplane/result.png | The parked page's console pictures. No built page used them, but they were served, so they point at the console picture /wattplane shows |

Each URL in the table also has a trailing-slash twin (/demo/, /services/ai-factory/ and so on). The twin is its own entry in vercel.json, with the same destination.

The 17 Nov spec listed /services and /partners as retired, with 301s to /networking and /about#partners. Both are live pages again, and those redirects are gone from vercel.json.

Host: any path on www.baaz.dev returns a 301 to the same path on https://baaz.dev. This is the last entry in vercel.json. Any other URL with a trailing slash gets a 308 to the address without it (trailingSlash: false in vercel.json).

**WattPlane.** /wattplane and /wattplane/docs are pages (4.5, 4.6), and vercel.json has no redirect for either. /wattplane/ gets the 308 to /wattplane, as any address with a trailing slash does.

/open-source#wattplane: WattPlane used to be a section of /open-source. A fragment never reaches the server, so a script on /open-source sends that address to /wattplane.

No /blog/archive page is built (archiveBasePath: null in docusaurus.config.js). The address redirects to /blog.

/case-studies/rdma-kubernetes keeps its address and stays a page.

scripts/seo-check.sh checks every page in section 2 for a 200, the WattPlane docs home and every page of wattplane-docs.map.json included, and the posts /blog/why-we-built-wattplane and /blog/getting-started-secondary-networks-kubernetes. It checks every row above, with and without the trailing slash, for its 301, and /about/ and /wattplane/ for their 308. Against production it also checks the http to https redirect and the www host redirect.

## 4. Page copy

Copy below is as of 1 Jan 2027. Eyebrows and small labels are typed in sentence case and set in capitals by CSS; text typed in capitals in the source is given in capitals here. In "- **Title.** text" lines the period after the bold title belongs to this spec, not to the page. Every "Talk to us" button opens the booking page (cal.com/baazhq) in a new tab, apart from the one at the end of the WattPlane docs home, which goes to /contact (4.6).

### 4.1 Home (/)

Job of the page: says what BaaZ does (the engineering for GPU compute at energy sites and GPU clusters in racks), who owns the hardware and how BaaZ builds, and sends each visitor on to the energy-sites solution or /services. One action: Talk to us, in the menu, under the headline, at the end and in the footer.

Title tag: Distributed GPU Compute at Energy Sites and GPU Clusters \| BaaZ  
Meta description: BaaZ does the engineering for distributed GPU compute at energy sites and GPU clusters in racks, on hardware you own, with open-source software.  
og image: the site default, /img/og-default.png. No separate og:title; the title tag is used.  
Structured data: an Organization block (the only one on the home page), set in src/pages/index.js, with the meta description as its description. Its @id, https://baaz.dev/#organization, is the one every other block points at (section 5).

**Eyebrow:** GPU infrastructure

**H1:** We engineer distributed GPU compute at energy sites and GPU clusters in racks.

**Lead:** You own the sites and the hardware. We do the engineering, from bare metal to running models. We build with open-source software and contribute to it.  
Link, inside the lead: contribute to it (/open-source). It is underlined, in the lead's own color.

Button: Talk to us (booking page). Outlined button: See the services (/services)

A faint square grid sits behind the top of the opening and fades out downward.

Drawing (src/components/HeroSystem), under the buttons, in a bordered frame. Three columns, each under a small label, joined left to right by arrows:

- **You own.** Two cards, each a small picture, a name and a line: GPU pods at energy sites, "Many small sites, run as one fleet" (a power source and its line in the energy color, and three pods) · GPU clusters in racks, "In a data center or on premises" (five racks).
- **We engineer.** Four rows inside a bracket, the label in the accent. Each row has its own icon and color, a name and what is built in it. The three layers come first, with the workloads on top. Under them is GPU power control, in the energy color (the site's amber). It is not a fourth layer, so it carries a small tag beside its name: Through every layer. The rows carry no numbers.
- **You get.** One card: Running models, "Yours to use or to sell" (an activity trace).

| Icon and color | Name | What is built in it | Links to |
|---|---|---|---|
| Play, violet | Workloads: training and inference | Training jobs · Model endpoints · Developer platforms | /services#workloads |
| Three linked nodes, the accent blue | Network and platform | Primary and secondary networks · Kubernetes · GPU scheduling | /services#network-and-platform |
| Chip, green | Bare metal and GPU systems | Remote bring-up · Firmware and drivers · Acceptance tests | /services#bare-metal-and-gpu-systems |
| Bolt, amber | GPU power control, with the tag Through every layer | Link to the energy system · Limits per GPU · Energy metering | /distributed-gpu-compute#power |

Nothing is written under the columns.

Each row is one link, and its border takes the row's full color on hover and on keyboard focus. A line of items breaks only between items. On a narrow row the tag drops under the name. Below 1140 px the columns stack top to bottom with arrows pointing down, the rows run from GPU power control up to the workloads, and the two You own cards sit side by side down to 760 px; nothing scrolls sideways. The pictures and connectors are decorative and hidden from screen readers; every word is real text. The drawing carries the three layers, so the page has no separate block for them.

**H2, eyebrow "What we build":** GPU compute in two shapes

Two cards side by side, one above the other on a phone. The first is highlighted with an accent border and wash.

Card 1, label: a map pin, then DISTRIBUTED. No number.  
**H3:** Distributed GPU compute at energy sites  
GPU pods placed where the power is. Many small sites, run as one fleet.  
Points: Every pod brought up from one baseline · Sites joined into one fleet · GPU power matched to each site's supply  
Link: See the solution (/distributed-gpu-compute)

Card 2, label: a rack, then RACKS. No number.  
**H3:** GPU clusters  
In a data center or on premises. Installed racks taken to running training and inference.  
Points: Bring-up and acceptance tests · GPU networking and Kubernetes · Training, inference and operations  
Link: See the services (/services)

**H2:** What changes when GPUs run at an energy site

Four cards (src/components/SiteChanges), each a small picture, an H3 and one line on what we build. The picture shows the change, so the card carries no second sentence. Four in a row from 1140 px, two by two below that, one column below 640 px.

| H3 | Picture | Line | Color |
|---|---|---|---|
| Power sets the limit | The power a site can give over a day, as a curve, and the GPUs' draw as bars that stay under it | No pod draws more than its site can give. | Amber |
| Nobody is on site | A console, a dashed arrow, and a far-off pod with a restart mark | Bring-up, checks, restarts and rebuilds all happen remotely. | Green |
| Many small sites | Three pods of different sizes, joined into one fleet | Every pod on one baseline, joined into one fleet. | The accent blue |
| It has to earn | One pod, with its capacity going out three ways: dedicated, by use, to a cloud | Capacity you can sell as dedicated GPUs, models billed by use, or supply for another cloud. | Violet |

The pictures use the language of the opening drawing: dark cells and blue bars for GPUs. Each uses one more color for what we build, the color of the row of the opening drawing that answers the change: GPU power control, bare metal and GPU systems, network and platform, workloads. They hold no words and no figures, and each has a text alternative that says what it shows.

**H2:** From installed pods to a running fleet

We start once the pods are in place, and stay until the fleet earns.

Link: See the solution (/distributed-gpu-compute)

The five-stage lifecycle, on a panel background: five cards in a row, in order, wrapping on narrow screens. Each card shows the stage's icon on a small tile washed with the stage's color, then the H3 and the text. No card carries a number. The H3 is a link to the stage on the energy-sites page, stretched over the whole card, border included, so the whole card is one click target, and its focus ring is drawn around the card. The Power card's text holds a second link, WattPlane, which sits above the card's link, so there is no link inside a link.

| Icon and color | H3 | Text | Links to |
|---|---|---|---|
| Chip, green | Bring-up | Every pod brought up remotely from one baseline, so site two matches site one. | /distributed-gpu-compute#bringup |
| Three linked nodes, the accent blue | Connect | Sites joined into one fleet: network, Kubernetes and remote management. | /distributed-gpu-compute#connect |
| Bolt, amber | Power | Each GPU's power set to what its site can supply. We do this with WattPlane, which we built and open-sourced. | /distributed-gpu-compute#power. The word WattPlane links to /wattplane |
| Check in a disc, violet | Prove | A full day and night of real workloads, plus failures we cause on purpose. | /distributed-gpu-compute#prove |
| Gear, rose | Operate | Your team takes over with our runbooks. Or we stay on. | /distributed-gpu-compute#operate |

The chip, the nodes and the bolt are the icons of the matching rows of the opening drawing, in the same colors.

**Closing. H2:** Have GPUs to bring up, or pods at energy sites?  
Tell us what is installed and where. We'll say how we would run it.  
Button: Talk to us. Text and button sit in one bordered card.

### 4.2 Services (/services)

Job of the page: shows the three layers BaaZ takes on, from bare metal to running models, with the partner-led site work under them. One action: Talk to us, in the menu, at the end and in the footer.

Title tag: GPU Infrastructure Consulting, From Bare Metal to Models \| BaaZ  
Meta description: GPU infrastructure consulting and engineering: bare metal and GPU systems, networking and Kubernetes, training and inference. In a data center or at energy sites.  
og image: /img/og-default.png, set on the page (the same image as the site default). No separate og:title; the title tag is used.  
Structured data: Service, name "GPU infrastructure consulting and services", serviceType "GPU infrastructure consulting", url https://baaz.dev/services, provider BaaZ (by its @id), areaServed Worldwide.  
Breadcrumb data: Home › Services, from src/theme/Root.js. No breadcrumb is shown on the page.

**Eyebrow:** Services

**H1:** Every layer of a GPU cluster, from bare metal to running models.

**Lead:** In a data center or across energy sites. Bring us in for one layer, or for all three.

Under the lead, one line in small type: Built with open-source software we contribute to.  
Link, inside that line: open-source software we contribute to (/open-source).

No button under the headline.

**The stack** (src/components/LayerStack, drawing in StackArt.jsx). No heading. An isometric GPU cluster drawn as three stacked slabs on a fourth, dashed base. The bottom slab carries GPU servers, the middle one a mesh of linked network nodes, the top one workload tiles. A dashed accent line runs up the back corner through all three, with a dot on each slab, and is labeled at the top: GPU power control / through every layer. Text alternative: "A GPU cluster as three stacked layers: bare metal and GPU systems, then network and platform, then training and inference workloads on top, with GPU power control running through all three. Under them, drawn with a dashed outline, a partner-led base: site and cooling"

Each slab has a label to its right, joined by a short leader line: the layer's icon in the layer's color, the name, then a line. The labels carry no numbers. From the bottom slab up:

| Icon and color | Name | Line in the drawing |
|---|---|---|
| Chip, green | Bare metal and GPU systems | Bring-up, one baseline on every node, tested before go-live |
| Three linked nodes, the accent blue | Network and platform | Networking in clusters and between sites, Kubernetes on top |
| Play, violet | Workloads | Training and inference, watched and kept healthy |

They are the icons and colors of the same three rows of the home drawing. The partner-led base sits under the bottom layer. It is drawn with a dashed outline and a dashed leader line, and labeled PARTNER-LED / Site and cooling / Data center planning, cooling and chilling, site management. The base is not a control and never pulls out.

How the stack works:

- **Select.** Clicking or tapping a slab, its label or its card pulls that layer out to the right like a drawer. The layers below it and the base drop down to open a gap, and the other layers and the base fade. The power line and its label do not move or fade. Selecting it again, or the "Show all layers" button, puts it back.
- **Hover.** A mouse hover on a slab, label or card, or keyboard focus on a label's button or a card, nudges that layer a little to the right and highlights its card. The layer that is pulled out is not nudged. A tap never leaves a layer nudged.
- **Status line** under the drawing. Left: "Select a layer to pull it out." at rest. With a layer out, the name of that layer and "Select it again to put it back.", for example "Bare metal and GPU systems. Select it again to put it back.", followed by a "Show all layers" button. Right: IN A RACK OR ACROSS ENERGY SITES.
- **Address.** The address follows the selection: /services#bare-metal-and-gpu-systems, /services#network-and-platform, /services#workloads, replaced in place with no new history entries. Opening one of these links, as the rows of the home page's drawing and the footer's Services column do, loads the page with that layer out and the drawing scrolled into view. Each layer id is also an empty anchor at the top of the drawing's frame, so without JavaScript the link still lands on the drawing, and link checkers find the target.
- **Cards.** Clicking a card while less than half of the drawing is on screen scrolls the drawing into view.
- **Keyboard.** Each label carries an invisible button, top layer first, named "Pull out the Workloads layer", "Pull out the Network and platform layer" and "Pull out the Bare metal and GPU systems layer".
- **Phone.** Below 720 px the drawing is cropped to the slabs. The labels, leader lines, base label and label buttons are hidden; the slabs and the cards are the controls. The power label stays.

The three layers: three cards in a row under a rule, one column on a phone. Each card is a toggle for its layer and shows its icon in its color, its name and three lines. The selected card has an accent border and a faint accent wash.

- **Bare metal and GPU systems.** Remote bring-up through each server's management controller · Firmware, operating system and drivers from one baseline · Burn-in and acceptance tests before go-live
- **Network and platform.** GPU networking inside clusters and between sites · Kubernetes and GPU scheduling · Remote management and security
- **Workloads.** Training across nodes, with RDMA and recovery from failures · Inference tuned for latency and cost per token · GPU power matched to the supply

**Partner-led section**, in a dashed box like the base in the drawing.

Tag: Partner-led  
**H2:** The site around the cluster.  
Link: See our partners (/partners)

Beside it, three rows, each an H3 and a line:

- **Data center planning.** Layout, power and capacity, planned before the hardware arrives.
- **Cooling and chilling.** Air and liquid cooling sized for the density of the GPUs.
- **Site management.** Day-to-day running of the site once it is live.

**Solution card.** The whole card links to /distributed-gpu-compute and has an accent border and wash. Eyebrow: Solution. Title, not a heading: GPU compute at energy sites. Line: GPU pods at many sites, run as one fleet, with GPU power matched to each site's supply. Link text: See the solution.

**Closing. H2:** Tell us which layer you need.  
Button: Talk to us. The heading and the button sit in one bordered card, with no line under the heading.

### 4.3 GPU compute at energy sites (/distributed-gpu-compute)

Reader: a CEO or technology executive at a company with sites and power who has never heard of BaaZ, arriving from a message, a referral or search. One action: a free assessment of one site. The button reads "Book a free assessment", in the menu and at the end, and opens the booking page (cal.com/baazhq) in a new tab. The page gives no number of hours for the assessment. The footer keeps its Talk to us button. The page is one solution for every kind of energy site. Its opening names three kinds: solar and battery sites, crypto mining sites and EV charging sites. It names no homes and no customers, and there is no page per kind of site. The whitepaper is kept for outreach. The energy system is the customer's. The page claims nothing about managing or controlling energy. Words not in the page's own copy (the shared menu and footer aside, with the menu's "Training, inference and developer traffic" line and the footer's "Training and inference" link): agent, tunnel, enrollment, gateway, control plane, telemetry, depot, inference.

Title tag: Behind-the-Meter GPU Compute at Energy Sites \| BaaZ  
Meta description: Distributed GPU compute at energy sites, behind the meter. Five stages: bring up the pods, join them as one fleet, match GPU power to supply, prove it, run it.  
og:title: not set separately. It repeats the title tag.  
og image: /img/og-energy-sites.png, 1200 × 630, on the dark design: the BaaZ mark, the eyebrow DISTRIBUTED GPU COMPUTE AT ENERGY SITES, the headline as it read before 25 Dec, "GPU pods at energy sites, run as one fleet." (section 9), the line "We start once the pods are in place." and the five stages as a row of cards (01 Bring-up to 05 Operate).  
Structured data: Service, name "Distributed GPU compute at energy sites", alternateName "Behind-the-meter GPU compute", url https://baaz.dev/distributed-gpu-compute, provider BaaZ (by its @id), areaServed Worldwide. The site-wide BreadcrumbList (src/theme/Root.js) names the page "Distributed GPU compute".

**Eyebrow:** Solution · Distributed GPU compute at energy sites

**H1:** Your GPU pods at energy sites, run as one fleet.

**Lead:** Energy and hardware are yours. Services are what you sell. In between is a software layer, and it has to be built.

Under the lead, one line in small type: We build it with you, from open-source software we contribute to.  
Link, inside that line: open-source software we contribute to (/open-source).

There is no button under the headline.

**The kinds of site**, in a card beside the headline block, under the small label "For sites like these". The card drops below the text when the two no longer fit side by side. Three entries, each a name with one line under it:

- **Solar and battery sites.** Power that changes by the hour
- **Crypto mining sites.** Power and space already in place
- **EV charging sites.** A grid connection shared with chargers

**The four-part picture**, across the page under the opening: four cards in a row, joined by arrows, each with a small label, a name and one line. It shows what is the customer's and where the software layer sits. It is not a process graphic. The software layer card is wider and in the accent. At 960 px wide and below the cards stack and the arrows point down.

- **Energy** (label: Yours). Sites that already have power.
- **Hardware** (label: Yours). GPU pods, installed at the sites.
- **Software layer** (label: Built with BaaZ). Brings up the pods, joins the sites into one fleet and matches GPU power to supply.
- **Services** (label: Yours to sell). What your customers pay for.

**The problem**, on the panel background.

**H2 (no anchor), eyebrow "The problem":** Buying the GPUs is the easy part. Making them earn is the hard part.  
The two sentences sit on two lines, except on a phone.

Four rows, each a name with its text beside it. On a phone the name sits above its text.

- **GPUs that sit idle.** Each month before the first paying customer is cost without income.
- **A pilot that does not repeat.** A first site set up by hand cannot be copied to the next one.
- **A team you do not have.** Bring-up, networking, platform and serving are four separate skills.
- **A vendor you cannot leave.** A closed platform decides your costs and your roadmap from then on.

**The work.**

**H2 (no anchor), eyebrow "The work":** Five stages, from installed pods to one fleet.

**Lead:** We start once the pods are in place. Each stage ends with something you can check before the next one starts.

**Stage rail (the five-stage lifecycle):** a row of five cards under that lead. Each card shows the stage's icon in the stage's color, then its name, on one line, and links to its stage below: Bring-up (#bringup) · Connect (#connect) · Power (#power) · Prove (#prove) · Operate (#operate). The icons and colors are those of the home page's stage cards (4.1). No card carries a number. On narrow screens the cards wrap onto more rows. The home page's lifecycle cards link to the same five anchors, so keep them.

**The five stages.** One section per stage, in order. The second and the fourth (Connect and Prove) sit on the panel background. On the left of each: the eyebrow, the H2 and a box labeled YOU GET. The eyebrow is the stage's icon, then its name, both in the stage's color, with no number. The Power stage also has the day drawing under its rows. On the right: rows, each a name with its text beside it. On narrower screens the rows move below the box, and on a phone each name sits above its text. Below, rows are written "- **Name.** text". On the page the name has no period, and the text ends exactly as shown.

**H2 (anchor: bringup), eyebrow BRING-UP:** Every pod on one baseline, brought up remotely.

You get: Each pod brought up and accepted the same way, at every site.

- **Discovery.** Servers found through their management controllers
- **Baseline.** Firmware, BIOS, operating system and drivers the same on every node
- **GPU systems.** GPU health, PCIe and NVLink checked; GPUs split or passed through where needed
- **Acceptance.** Burn-in under full load before any workload lands

**H2 (anchor: connect), eyebrow CONNECT:** Many small sites, one fleet.

You get: Every site joined to one fleet you can run from anywhere.

- **Network.** Inside each pod and between sites, with each kind of traffic kept apart
- **Kubernetes.** One platform across sites, with GPU scheduling
- **Remote management.** Check, restart or rebuild any pod from anywhere
- **Security.** Access control, and isolation between tenants and sites

**H2 (anchor: power), eyebrow POWER:** GPU power that follows each site's supply.

You get: Every GPU linked to the energy system from the first day of power.

- **Reads.** The energy system: what each site can supply, minute by minute
- **Sets.** Each GPU's power limit, within its own range. The power layer is WattPlane, our open-source project.
- **Protects.** GPUs slow down first. If they must stop, they stop cleanly
- **Measures.** Energy per GPU, per job and per tenant

In the Sets row, where the page first speaks of power limits, the word WattPlane links to /wattplane, underlined in the row's own color. It is the page's one link to /wattplane.

**The day drawing**, across the full width under the Power stage's rows. It is an illustration: it shows no figures and no axis values. A light line is the power one site can give over a day: low at night, a rise and fall through the day, a level stretch in the evening. A stepped line in the accent is the power the GPUs draw, in hourly steps that stay under the light line. Legend: Power the site can give · Power the GPUs draw. Under the plot, three labels, a third of the width each: Night · Day · Evening. Caption: Illustration: power at one site over one day. Screen readers hear: "Over one day, the power a site can give rises and falls. The power the GPUs draw moves in steps and stays under it."

**H2 (anchor: prove), eyebrow PROVE:** Real workloads and real failures, then the decision to scale.

You get: Measured numbers from the pilot. The fleet is judged against them.

- **Real workloads.** Output and speed at each power level, on the models you plan to sell
- **Day and night.** How the pod behaves as supply rises and falls
- **Failure tests.** Power down to reserve, readings cut, a GPU pulled, a link dropped

**H2 (anchor: operate), eyebrow OPERATE:** Your team runs the fleet, or we do.

You get: A fleet that grows one site at a time.

- **Who runs it.** Your team, with our runbooks, code and training, or BaaZ under an agreement
- **Power.** Each GPU kept within its site's supply
- **Health.** Heat, errors, power and use across every pod. Failing parts get flagged early.
- **Updates.** Pushed to every pod remotely
- **New sites.** Brought up from the same baseline and tested the same way

**What you sell**, on the panel background, after the last stage.

**H2 (no anchor), eyebrow "What you sell":** Services your customers can sign up for.

**Lead:** You price and sell them. We build what each one needs.

Six cards, each an H3 with one line under it. They are the customer's services, not BaaZ's.

- **Dedicated GPUs.** Whole GPUs or whole servers reserved for one customer.
- **GPU cloud.** Self-service GPU instances for many customers, each kept apart.
- **Developer platforms.** Notebooks and workspaces for teams, with GPUs shared between users.
- **Model endpoints.** Open models served from your sites and billed by use.
- **Batch and fine-tuning jobs.** Work that can wait, run when a site has power to spare.
- **Capacity for another cloud.** Supply for a cloud that already has customers.

**Closing. H2 (no anchor):** Start with a free assessment of one site.  
Under it: Tell us where it is and what is installed. You get what the layer needs there, the risks we see and a plan, in writing.  
Button: Book a free assessment (the booking page, in a new tab). The text and the button share one card, the button on the right, or below the text when the card is too narrow.

Nothing else is on the page: no Why BaaZ block, and no drawing other than the four-part picture and the day drawing.

### 4.4 Networking for GPU clusters (/networking)

Reader: someone who runs a GPU cluster on Kubernetes (a head of infrastructure, a platform lead or a CTO). This page uses their terms: underlay, overlay, RDMA, SR-IOV, PFC, ECN. One action: Book a GPU Cluster Audit, in the menu, under the headline, in the offer and at the end; each opens the booking page.

Title tag: GPU Cluster Networking on Kubernetes \| BaaZ  
Meta description: Network design for GPU clusters on Kubernetes: a switch underlay for RDMA training, a pod overlay for inference and developer traffic, and a two-week audit.  
og:title: One GPU cluster, three kinds of traffic  
og image: /img/og-networking.png, 1200 × 630. It shows the eyebrow and the H1 above the drawing, on white, with the BaaZ logo.  
Structured data: Service, name "GPU Cluster Audit", url https://baaz.dev/networking, provider BaaZ (by its @id), areaServed Worldwide. The BreadcrumbList (Home › Networking) comes from src/theme/Root.js.

Menu button: Book a GPU Cluster Audit (the page passes its own; it opens the booking page, cal.com/baazhq, in a new tab). The label is long, so at 1080 px and below the menu folds into the phone menu and the button becomes the first item of the open menu.

**Eyebrow:** GPU cluster networking on Kubernetes

**H1 (two lines):** One GPU cluster, / three kinds of traffic (the second line is in the accent color)

**Lead:** Training, inference and developer work each need something different from the network. We design and configure it so each one gets its own path, from the switches up to the pods.

Button: Book a GPU Cluster Audit (the booking page, in a new tab)

**H2 (anchor: traffic):** Each kind of traffic, and the path it takes

Training traffic runs straight on the switch fabric and never enters the pod network. Inference and developer traffic stay on the pod network.

Drawing (on a light panel on the dark page; one layout from 900 px, another below): a Kubernetes cluster with two GPU nodes. Users and apps send requests, and developers open sessions, through a gateway onto the pod network (overlay). One node holds a model server and a training pod, the other a training pod and a notebook. Each training pod has eth0 on the pod network and a second interface, net1, that goes through the NIC to the switch fabric (underlay), where RDMA runs leaf to spine to leaf. Numbers mark the traffic: 1 training, by the label RDMA; 2 inference, by REQUESTS; 3 developer work, by SESSIONS. Desktop labels: USERS AND APPS, DEVELOPERS, REQUESTS, SESSIONS, GATEWAY, KUBERNETES CLUSTER, POD NETWORK · OVERLAY, GPU NODE, MODEL SERVER, TRAINING POD, NOTEBOOK, eth0, net1, NIC, SWITCH FABRIC · UNDERLAY, LEAF, SPINE, RDMA, INFINIBAND OR ROCE. On a phone the nodes stack, the overlay stands upright on the left and the underlay, with its LEAF, SPINE and LEAF switches, stands upright on the right, labeled UNDERLAY and SWITCHES; the phone layout has no RDMA or INFINIBAND OR ROCE label. Screen-reader description, the same for both layouts: "Two GPU nodes in one Kubernetes cluster. Requests from users and sessions from developers come in through a gateway onto the pod network, the overlay, and reach a model server and a notebook. Each training pod has a second interface that goes through the node's network card to the switch fabric, the underlay, where training traffic runs as RDMA from leaf to spine to leaf. The numbers mark training, inference and developer traffic."

| Traffic | What it carries | What it needs |
|---|---|---|
| 1 East-west. **Training** | Gradients between GPUs on different servers, at every step of a job. | RDMA on a lossless path, at the full speed of the link. |
| 2 North-south. **Inference** | Requests from users and applications, and the responses streamed back. | Low, steady latency, and one stable address in front of every replica. |
| 3 North-south. **Developer work** | Notebooks, terminals and dashboards: many small sessions through the day. | Access for each person, and a boundary between teams. |

On a phone (below 640 px) each row is a card, with "What it carries" and "What it needs" as labels inside it.

Under the table: Storage and out-of-band management run on networks of their own.

**H2 (anchor: layers):** What we configure, from the switch to the pod

There are three cards side by side, one column at 960 px and below. Each has a label, an H3 and a list.

- Underlay. **Switches and links:** Leaf and spine layout, link speeds and oversubscription · A lossless class for RDMA, with PFC and ECN set the same way on switches and NICs · MTU and DSCP matched end to end, ECMP across the spines · On InfiniBand: subnet manager, partition keys and adaptive routing
- Overlay. **Tenant and pod networks:** VXLAN segments and VRFs on the switches, where tenants share a fabric · The pod network, with encapsulation that fits inside the underlay's MTU · A load balancer and a gateway for traffic from outside · A namespace and a network policy for each team
- Secondary networks. **The second interface in a pod:** Host-device when one pod owns the whole NIC · SR-IOV when several pods share a NIC, each isolated in hardware · IPoIB on InfiniBand fabrics · Macvlan for development and single-NIC servers

**H2 (anchor: audit), eyebrow "The offer":** The GPU Cluster Audit

Two weeks on a cluster you already run. We test each path under load, fix what is safe to fix, and hand you the rest as a plan.

A card beside it, headed "You get", with three checked items: Test results from before and after · What is wrong, in order of priority · A fix plan, handed over to your team. Button: Book a GPU Cluster Audit (the booking page, in a new tab)

**H2 (anchor: open-source):** Write-ups and open source

There are two columns, one column at 960 px and below.

Eyebrow "From our blog". One row per item, each row a link:

- Link: Secondary networks for GPU workloads in Kubernetes (/blog/secondary-networks-gpu-kubernetes)
- Link: Dual-network Kubernetes pods with RDMA (/blog/dual-network-rdma-kubernetes-gh200)
- Link: ECMP hash collisions in a fat-tree (/blog/ecmp-hash-collisions-fat-tree-ai-clusters)
- Link: RDMA on bare-metal Kubernetes, with the tag "Case study" (/case-studies/rdma-kubernetes)

Eyebrow "Merged upstream". One row per repository. Each change links to its merged pull request on GitHub and opens in a new tab:

- **network-operator**
  - Link: One global configuration for the NIC cluster policy. (https://github.com/Mellanox/network-operator/pull/2070)
  - Link: MTU for IPoIB networks. (https://github.com/Mellanox/network-operator/pull/3147)
  - Link: Access mode for NIC firmware storage. (https://github.com/Mellanox/network-operator/pull/3266)
  - Link: Pod restarts on RDMA, SR-IOV and Multus changes. (https://github.com/Mellanox/network-operator/pull/2035)
- **ipoib-cni**
  - Link: MTU support. (https://github.com/Mellanox/ipoib-cni/pull/132)
- **doca-driver-build**
  - Link: NFS tools on the host, for NFS over RDMA. (https://github.com/Mellanox/doca-driver-build/pull/299)

Under the list: Changes we contributed to NVIDIA's open-source networking software. Link: See the full list (/open-source)

**Closing:** the button alone, no heading (Book a GPU Cluster Audit, the booking page, in a new tab). The section carries the screen-reader label "Book a GPU Cluster Audit".

Still to decide (kept off the page): cost; what the customer keeps if the audit finds nothing; credentials; whether the audit covers more than the network. To confirm: the inference row, the developer row and the three pod-network lines have no published post behind them yet.

**Case study (/case-studies/rdma-kubernetes):** the body of the original RDMA case study (src/components/RdmaWriteUp) with every figure removed (no measured numbers); otherwise the same text, its four tables and its four diagrams. The diagram captions are TCP/IP Data Path vs RDMA Data Path · Physical Network Topology · Pod Network Architecture with Multus CNI · Distributed Training Stack. Their alt text, in the same order: "Comparison diagram showing TCP/IP data path with multiple memory copies through CPU versus RDMA direct path bypassing CPU" · "Physical network topology showing separate management and RDMA networks connecting GPU servers" · "Pod network architecture diagram showing eth0 for Calico and net1 for RDMA via Multus CNI" · "Distributed training stack diagram showing Kubeflow Training Operator, PyTorchJob, and KAI Scheduler integration". Title tag: RDMA on bare-metal Kubernetes \| BaaZ. Meta description: How we moved a training cluster from TCP to RoCE with GPUDirect RDMA: NIC and switch selection, Multus dual-network pods, NVIDIA Network Operator, and NCCL GID configuration. The page sets no og:title or og image of its own, so og:title repeats the title tag and the og image is the site default, /img/og-default.png. Breadcrumb: Home › Networking › Case study (Home and Networking are links); the BreadcrumbList structured data follows the same trail (src/theme/Root.js). Eyebrow "Case study", H1 "RDMA on bare-metal Kubernetes". Menu button: the default, Talk to us, which opens the booking page in a new tab.

### 4.5 WattPlane (/wattplane)

Job of the page: says what WattPlane does, shows it at many sites, and sends the reader on to the docs, the repository, the post or a call. It is the page of the design that came with the owner's brief, and its words are the owner's, as the design writes them, with two words in US spelling at the owner's request (2 Jan 2027): "Centralized" and "data center". It says nothing of how WattPlane is sold, priced or tested, and names no license. Actions: Read the docs and View on GitHub in the opening, Quick start beside the result picture, and Talk to us in the menu, at the end and in the footer.

Title tag: WattPlane: open-source GPU power management for energy sites \| BaaZ  
Meta description: WattPlane sets each GPU's power limit so a site's GPUs stay inside the power the site has. Open source, built by BaaZ for GPU compute at energy sites.  
og:title: not set separately. It repeats the title tag.  
og image: /img/og-wattplane.png, 1200 × 630, on the dark design: the BaaZ mark at the top left, WATTPLANE in the accent at the top right, the H1 "More work from every kWh.", the first sentence of the lead, "WattPlane sets the power limit of every GPU, so that a site's GPUs stay inside the power the site has at that moment.", and, in a bordered box, the top of the page's drawing, cut off by the bottom edge.  
Structured data: none of its own. The site-wide BreadcrumbList (src/theme/Root.js) reads Home › WattPlane.

Menu button: Talk to us (the default), opens the booking page.

**The WattPlane bar** (src/wattplane/DocsBar), under the site's menu. It is the bar of the docs (4.6), with one more item. Left: the WattPlane logo (alt "WattPlane"), which links to /wattplane; a thin rule; Overview, the current item, marked as the current page, to /wattplane; Docs, to /wattplane/docs. Right: the release the docs show, v0.1.0, read from wattplane-docs.ref, in a small outlined tag in the mono type; then GitHub, with the GitHub icon, to https://github.com/baazhq/wattplane in a new tab. The bar's content has the width and side padding of the menu's. It is a nav landmark named "WattPlane".

The page has no eyebrow.

**H1:** More work from every kWh.

**Lead:** WattPlane sets the power limit of every GPU, so that a site's GPUs stay inside the power the site has at that moment. It is open source, and it is built by BaaZ.

Button: Read the docs, with an arrow (/wattplane/docs). Outlined button: View on GitHub, with the GitHub icon (https://github.com/baazhq/wattplane, in a new tab).

**H2 (anchor: centralized):** Centralized power management  
To the right of the heading, and under it when the two no longer fit: Your sites are where the power is. WattPlane sets the GPU limit at each of them, from one place.

**The drawing**, in a bordered box under the heading. It shows one WattPlane, on a management node ("Runs once, on your management node"), linked by dotted lines to three sites, each with its GPU power limit as a row of bars, with no numbers: Site X, Solar + battery, tagged Full sun; Site Y, Temporary venue, tagged Cap from the venue's EMS; Site Z, Data center rack, tagged Fixed rack power. It is not a process graphic: it has no steps. The files, 880 × 508, came with the brief: static/img/wattplane/many-sites-dark.svg, and many-sites-light.svg as its light version. The page shows them with ThemedImage; while the theme switch is off, src/theme/ThemedImage shows the dark file only (section 7). The drawing is never narrower than 640 px: on a narrower screen the box scrolls sideways. The box can take keyboard focus and is a region named by the heading.

Alt text: One WattPlane, on a management node, linked to three sites: a solar and battery site, a temporary venue under a cap, and a data center rack on fixed power

**The four points**, under the drawing: a list of four cards, two by two while two fit side by side at 460 px or more each, else one column. Each card has its icon on a small tile washed with its color, an H3 and one line. No card carries a number.

| Icon and color | H3 | Line |
|---|---|---|
| Sun, amber | It follows the site | The limit moves with the power the site has: solar and a battery, a fixed feed, or a cap from the site's own energy system. |
| Bolt, the accent blue | Firm work keeps its power | Work that must not slow down stays at full power. Flexible work gives way first. |
| Shield with a check, green | A lost link is safe | A site that loses its link to WattPlane drops to a safe limit by itself. The other sites carry on. |
| Plug, violet | It fits what you run | It takes a cap from your energy management system, and it recommends limits before it sets any. |

The bolt is the site's own icon (src/components/ui/Icons.jsx). The sun, the shield and the plug are drawn in the page as the design draws them, because the site's set has no match. The colors come from the tone classes (section 7).

**H2 (no anchor):** See a day play out  
Replay a recorded day at a solar and battery site or at an EV charging site. At the end you read the result: the energy the GPUs got, how firm work fared, and whether the site went over its limit.  
Outlined button: Quick start (/wattplane/docs/quick-start)

**The result picture**, to the right of the words, and under them when the two no longer fit. It sits in a bordered frame with rounded corners, on the console's own light page color (#F5F7FA), and is as wide as its column. File: static/img/wattplane/result.png, 2144 × 1234. It is docs/img/results.png from the main branch of WattPlane's repository, taken on 1 Jan 2027, cut to its main panel: from the top of the result's banner to the bottom of the card "Power through the day", with no side menu and no breadcrumb. It is cut only: every pixel is the original's. It shows the console after a replayed day at an EV charging site: the banner "Limit held" with its line, the day and a New replay button; four tiles, GPU energy, Spare capacity used, Overshoots and Firm work; and the chart of the GPUs' and the chargers' power through the day under the 40 kW grid connection. Its numbers are the replay's own, as in the post (section 9). It loads lazily.

Alt text: The WattPlane console: the result of a day of GPU compute at an EV charging site

**Closing**, one bordered card. **H2 (no anchor):** Built by BaaZ  
We help teams build distributed GPU compute at energy sites. WattPlane is the power part of that work.  
Button: Talk to us (the site's TalkToUs: the booking page, in a new tab). Beside it, a link: Why we built WattPlane (/blog/why-we-built-wattplane), underlined. The text and the actions share one card, the actions on the right, or below the text when the card is too narrow.

The page takes every color from the site's tokens, apart from the frame behind the result picture. The site is dark only and has no light tokens, so the page has no light version of its own.

### 4.6 WattPlane docs (/wattplane/docs)

The WattPlane docs in the site's look, under the site's menu and the WattPlane bar. The pages' words are WattPlane's, from its repository. They are not edited here, and the site's copy rules do not apply to them (section 1). What the site writes around them, the docs bar and the docs home, is held to the rules.

**Where the pages come from.** The pages are not in this repository. scripts/fetch-wattplane-docs.mjs puts them into wattplane-docs/, which is git-ignored, before every build and before the dev server (section 7). Its first lines say all of what follows.

- The source: WattPlane's repository, named in wattplane-docs.map.json (`repo`, baazhq/wattplane, folder `docs`), at the tag in wattplane-docs.ref, one line: v0.1.0. With no token, the script downloads the tag's archive from codeload.github.com, which is not GitHub's REST API and so is not held to its limit of 60 requests an hour for each address. With `WATTPLANE_DOCS_TOKEN` set, it downloads the archive from GitHub's REST API with the token, so a private repository can be read. With `WATTPLANE_DOCS_DIR` set, it reads that local folder instead, as the repository's docs/ folder. Only docs/ of the archive is used.
- What is left out: what the map names under `leaveOut`, the index (README.md), which the site's own docs home replaces, and dev/.
- The docs home: the script copies src/wattplane/docs-home.mdx in as wattplane-docs/index.mdx.
- Each page's name in the sidebar, the breadcrumbs and Previous and Next: the script adds the page's label from the map to its front matter as `sidebar_label`, unless the page sets one.
- Links. A link to a page becomes the page's address on the site (concepts.md becomes /wattplane/docs/concepts), written in angle brackets so that Docusaurus 2.4 does not read it as a link to a file. A link to the index becomes a link to the docs home. A link that leaves docs/, or leads into dev/, becomes a link to the file in the repository at the same tag (github.com/baazhq/wattplane/blob/v0.1.0/...). A picture inside docs/ is built into the site; one outside it, and any src or srcset in HTML, is read from raw.githubusercontent.com at the same tag. Code blocks and code spans are left as they are.
- MDX 1. This site, on Docusaurus 2, reads every .md file as MDX 1, which fails on some of what GitHub shows. The script changes only what MDX 1 cannot read, outside code blocks and code spans, without changing a word: a tag HTML leaves open, such as `<br>`, is closed; an HTML attribute gets its JSX name (colspan becomes colSpan), and class and style are left out, as GitHub leaves them out; an attribute value without quotes is put in quotes; a tag GitHub does not show is left out, as GitHub does, with a note in the build log; a tag GitHub shows as text, such as `<script>`, is written with `&lt;`; braces inside an HTML block are written as entities; and a line that starts a block with import or export has its first letter written as an entity. What MDX 1 reads as GitHub does is left as it is: braces in a sentence, an address in angle brackets, a "<" that starts no tag, and HTML comments.
- Faults that stop the build. The script stops with an error that says why, and leaves wattplane-docs/ as it was, when a page of the map is missing from docs/, when docs/ holds a page the map does not know, when a page links to a page that is not there, when the download fails or GitHub refuses it (it asks whether the repository is public and the tag is one of its tags), when the archive cannot be unpacked or holds no docs/, when the folder in `WATTPLANE_DOCS_DIR` does not exist, or when the docs home file is missing.

**Addresses.** /wattplane/docs is the docs home. Each page is at /wattplane/docs/\<page\>, under its file name without .md, for example /wattplane/docs/evcc. The route is `route` in the map.

**The sidebar** (sidebarsWattplane.js, built from the map): five groups, in this order, which is also the order of Previous and Next. No group folds. A group's name is a heading over its pages, not a link: plain text in capitals, in the site's type at 12px, semibold and spaced out, in `--bz-ink`, so it stands out more than the pages under it, which are in `--bz-quiet` at the normal weight. It takes no focus and does not change under the pointer. It is also the name of the list of its pages, and the drawn text is hidden from screen readers, so a screen reader says "Start here, list, 2 items" once, as the name is written (src/theme/DocSidebarItem/Category). The current page, and only it, is marked: a bar in the accent at its left edge, a tint of the accent behind it, and its name in `--bz-ink`, a little heavier. In forced colors (Windows High Contrast), where the browser drops the tint and draws every page in the same color, the bar stays, in that color. A page under the pointer turns `--bz-ink` on a faint wash, with no bar. A page with the keyboard focus has the site's focus ring, inside its row. A page under another page, The sample site, number by number, is indented under EV charging site behind a thin line. When it is the current page, EV charging site looks like any other page. The whole list fits a window 1440 by 900 without scrolling. In a lower window it scrolls in its box.

| Group | Pages (name in the sidebar, then file) |
|---|---|
| Start here | Quick start (quick-start) · Concepts (concepts) |
| Sites | A site with a fixed limit (rack-room-venue) · EV charging site (ev-charging), with The sample site, number by number (charging-site-numbers) under it · Solar + battery site (solar-battery) |
| Real sites | Run a real site (live) · Connect evcc (evcc) |
| Use | Console (console) · Install (install) · External cap (external-cap) · Reports (report) · Datasets (datasets) |
| Reference | Architecture (architecture) · Configuration (configuration) · Settings (settings) · Simulator (simulator) |

**The docs bar**, on every docs page, under the site's menu: the WattPlane bar of 4.5, without Overview. The logo links to /wattplane; Docs, the current item, to /wattplane/docs, and it is marked as the current page on the docs home; at the right, the release from wattplane-docs.ref and GitHub, to the repository in a new tab.

**The docs home** (src/wattplane/DocsHome.js, which src/wattplane/docs-home.mdx renders; the front matter there gives it the slug /, hides its title and "On this page", and turns off Edit this page and Previous and Next). No sidebar, no "On this page", no Edit this page and no Previous or Next. Every name and line on it comes from the map, the same list the sidebar is built from.

- **H1:** WattPlane docs
- **Lead:** WattPlane is open-source power management for NVIDIA GPUs on Kubernetes, built for distributed compute at energy sites. These pages say how to run it at each kind of site.
- Two cards side by side, each a link with an icon in the accent, the page's name and its line: Quick start, "From a clone to a first replay, on a laptop." (a play mark) · Concepts, "The five places GPUs run, the limit, and firm and flexible work." (stacked layers).
- The other four groups, two by two, each under an H2 with its icon in a color of its own, and each page a row with its name and its line. No numbers on anything.

| Icon and color | Group | Pages and lines |
|---|---|---|
| Map pin, amber | Sites | A site with a fixed limit: A rack, a room or a venue. · EV charging site: GPUs and chargers on one grid connection, replayed from recorded days. · The sample site, number by number: Where each number of the sample charging site comes from. · Solar + battery site: GPUs on the sun by day and the battery by night. |
| Bolt, green | Real sites | Run a real site: A real rack, room, venue or solar + battery site, and what the Live page says. · Connect evcc: The separate program a real solar + battery site is read through. |
| Window, violet | Use | Console: Every page, and what its numbers mean. · Install: Real GPUs: the two charts and the first-run check. · External cap: A cap from your EMS or other software: the rules and the three calls. · Reports: Exporting a run, and reading its numbers. · Datasets: Where the recorded days come from. |
| Book, the accent blue | Reference | Architecture: The parts, and how they talk. · Configuration: How every program is configured: config file, secrets and settings. · Settings: Every setting of a site, with its default and what it does. · Simulator: The power side of a simulated site, and the format of a day file. |

- One box at the end: WattPlane is built by BaaZ. If you want help putting it on your site, talk to us. Small outlined button: Talk to us, to /contact (`contactPage` in the map), in the same tab. It is a plain link, not the site's TalkToUs, and sends no event.
- Below 997 px the cards and the groups are one column.

**A page.** At the left, the sidebar, with the current page marked. In the middle, the breadcrumbs, then the page. At the right on a wide screen, "On this page", the page's headings, under a label in the style of the sidebar's group names. Under the page: Edit this page, which opens the page's file on GitHub on `main` (github.com/baazhq/wattplane/edit/main/docs/\<file\>), then Previous and Next. A line of code longer than the page scrolls sideways inside its block. Every table sits in a box (src/wattplane/wrapTables.js) that scrolls sideways when the table is wider than the page, and the box can take keyboard focus. The page itself never scrolls sideways. On a phone, below 997 px, the theme's own behavior is kept: the sidebar is in the theme's menu, opened by the theme's menu button, which stands at the start of the breadcrumbs (src/theme/DocBreadcrumbs), and "On this page" opens above the page.

**Breadcrumbs.** "Docs / group / page": Docs links to the docs home (src/theme/DocBreadcrumbs/Items/Home), the group is a label, and a page under another page, The sample site, number by number, has EV charging site as a link between them. They are the theme's breadcrumbs, with its BreadcrumbList microdata, so src/theme/Root.js adds no BreadcrumbList to these pages. The docs home has no visible breadcrumbs and keeps Root.js's BreadcrumbList: Home › WattPlane › Docs.

**Titles and descriptions.** A page's title tag is its own title, then " \| WattPlane docs \| BaaZ", for example "Connect evcc \| WattPlane docs \| BaaZ" (src/theme/DocItem/Metadata). Its own title is the title in its front matter, or else its first heading. The docs home's title tag is "WattPlane docs \| BaaZ". A page's meta description is its first paragraph, which Docusaurus takes by itself. The docs home's is set in docs-home.mdx: Documentation for WattPlane, open-source power management for NVIDIA GPUs on Kubernetes, built for distributed GPU compute at energy sites: solar and battery sites, EV charging sites, racks, rooms and venues. og:title repeats the title tag, and the og image is the site default, /img/og-default.png. Every docs page carries robots "index, follow" and its own self-canonical.

**Sitemap.** The docs home and all 17 pages are in the sitemap. scripts/build-check.sh counts them.

**Theme files.** The site stays on Docusaurus 2.4.1 (section 9), so the docs kit, written for Docusaurus 3, was ported to it.

- A second docs plugin in docusaurus.config.js, id `wattplane`, path wattplane-docs, route base wattplane/docs, sidebar sidebarsWattplane.js, the rehype plugins wrapTables and wrapDiagrams, and `editUrl` for Edit this page. The site has no other docs plugin.
- src/theme/DocPage/Layout, ejected from theme-classic 2.4.1 as src/theme/BlogLayout was: it renders the site's Navbar, then, on the WattPlane docs, the docs bar (inside a nav named "WattPlane docs") and the docs as the theme lays them out, in .wp-docs and .wp-docs-page. The site's footer comes through src/theme/Footer.
- src/theme/DocItem/Metadata wraps the theme's metadata and sets the title of each page but the docs home.
- src/theme/DocBreadcrumbs puts the theme's phone menu button before the breadcrumbs, and src/theme/DocBreadcrumbs/Items/Home makes the first breadcrumb read Docs.
- src/theme/DocSidebarItem/Category wraps the theme's sidebar category and writes each group's name as plain text that names the list of its pages. The theme writes it as a link with no address.
- The four wrappers leave the pages of any other docs plugin as the theme draws them.
- `customFields.wattplaneDocsRef` in docusaurus.config.js is the release, read from wattplane-docs.ref, for the docs bar.

**CSS scoping.** src/css/wattplane-docs.css is the second `customCss` file. Every rule in it starts with html.plugin-id-wattplane, a class Docusaurus puts on these pages and on no other, so it changes no other page; scripts/build-check.sh checks both halves. The docs keep the width and side padding of the site's menu and of the docs bar, and take the site's tokens. The rules that need one of the theme's hashed class names match its start ([class*='docMainContainer_']). The site is dark only. If a page is set to light, the docs themselves turn light: the file points the tokens they use at light values inside the docs and the theme's phone menu, while the site's menu, the docs bar and the footer stay as the site draws them, and code and diagrams stay on a dark panel.

**Mermaid.** Diagrams written as mermaid code blocks (the Architecture page has them) are drawn by @docusaurus/theme-mermaid 2.4.1 (`markdown.mermaid` and `themes` in docusaurus.config.js). Their colors are the site's tokens written out in `themeConfig.mermaid`, one set for both themes, on Mermaid's base theme. A diagram keeps its own size so its words stay readable, and sits in a panel (src/wattplane/wrapDiagrams.js) that scrolls sideways when the diagram is wider than the page and can take keyboard focus. Mermaid 9 imports a file of cytoscape that the installed cytoscape exports to require() only, so a small plugin in docusaurus.config.js points webpack at it.

**A new release, or a page added or removed upstream.**

- To show a new release of WattPlane, change the tag in wattplane-docs.ref. The next build fetches that release's pages, and the docs bar shows the new tag.
- If the build stops over a page the map does not know, or a page that is missing, the docs changed upstream. Add the page to a group of wattplane-docs.map.json, with its id, its label and its one line, the way the other pages are listed, or add it to `leaveOut`; or take a removed page out. The map is the only place the list lives: the sidebar, the docs home, the fetch, scripts/build-check.sh and scripts/seo-check.sh all read it.

### 4.7 Open source (/open-source)

Title tag: Open-Source GPU Infrastructure \| BaaZ  
Meta description: The open-source projects we build GPU infrastructure with, and the pull requests we send upstream: NVIDIA networking software, the KAI Scheduler and run-ai.  
og:title and og image: not set by the page. og:title is the title tag; the image is the site default (img/og-default.png).

Menu button: Talk to us (the default), opens the booking page.

**Eyebrow:** Open source

**H1:** Open-source GPU infrastructure

**Lead:** We build GPU infrastructure from open-source projects, write only what is missing, and send fixes upstream.

**WattPlane**, one bordered box under the opening, before the layer table. It is laid out like the head of the pull request table: on the left an H2 (no anchor, set in the small heading size) and its line, on the right the two links, which wrap under them on a narrow screen.

**H2:** WattPlane  
Our own project: open-source power management for GPUs at energy sites.  
Links, each with an arrow: About WattPlane (/wattplane) · GitHub (https://github.com/baazhq/wattplane, in a new tab)

**H2 (anchor: stack-title), eyebrow "Built with":** The open-source projects we build with

Layer by layer, with the merged changes we contributed to each project.

**The layer table.** One bordered box. The column headings are LAYER · PROJECT · MERGED CHANGES; that header row is visual only. The layers and their projects are the `STACK` array in src/pages/open-source/index.jsx. A project that has a `repo` reads its changes from `PULLS`: its merged pull requests as numbers, oldest first, each opening github.com/\<project\>/pull/\<number\> in a new tab and labelled with the pull request's title. When none is merged, the cell says how many are open, in the form "2 open, listed below". A project with no `repo` shows no changes. On a phone the header row is hidden, each layer sits above its projects and each project above its changes; the box never scrolls sideways. This is the one list of projects on the site (section 1). Add a project only if we deploy it.

| Layer | Project | Merged changes |
|---|---|---|
| GPU networking | network-operator | \#2035 · \#2070 · \#3147 · \#3266 · \#3770 |
| | doca-driver-build | \#299 |
| | ipoib-cni | \#132 |
| Kubernetes and scheduling | Kubernetes | |
| | KAI Scheduler | \#857 · \#1382 |
| Workload platform | run-ai | \#6492 |

Under the table: Where a layer is missing, we write it.

**H2 (anchor: contributions-title), eyebrow "Contributions":** Pull requests to the tools GPU clusters depend on

NVIDIA's Kubernetes networking software, the KAI Scheduler and run-ai. Each row opens its pull request.

**Three counters beside the heading:** PULL REQUESTS · MERGED · PROJECTS (in capitals, as written in the source). Each shows its number above its label. The code computes each one from the table rows: the number of rows, the rows marked Merged, and the number of distinct projects. None is typed in. With the rows below they read 14, 10 and 6.

**The pull request table.** One table in its own bordered box, newest first. The rows are the `PULLS` array in src/pages/open-source/index.jsx. The column headings are PROJECT · PULL REQUEST · STATUS; that header row is visual only. Each row is one link, in a list labelled by the H2, and opens github.com/\<project\>/pull/\<number\> in a new tab. The pull request cell gives the number, then the title. The status cell gives a pill with a dot, Merged or Open (Open has its own style), then the month. The rows are at least 760 px wide, so on a phone the box scrolls sideways.

For a merged pull request the month is the month of the merge; for an open one, the month it was opened. A new pull request is added as Open and changes to Merged when it lands; one closed without a merge is not listed.

| Project | Pull request | Status |
|---|---|---|
| dsx-ai-factory/run-ai | \#6492 Frontend listens on IPv6 only where the host supports it | Merged, Dec 2026 |
| dsx-ai-factory/run-ai | \#6638 Negative gpu.deserved rejected when node pool quota is disabled | Open, Dec 2026 |
| dsx-ai-factory/run-ai | \#6357 DRA GPU components recognized in the node readiness check | Open, Dec 2026 |
| Mellanox/network-operator | \#3770 Unit tests across the state package | Merged, Nov 2026 |
| dsx-ai-factory/run-ai | \#6090 PVC size rollback to the cluster's requested capacity | Open, Nov 2026 |
| Mellanox/nic-configuration-operator | \#598 Port link state in the NicDevice status | Open, Nov 2026 |
| Mellanox/network-operator | \#3266 Configurable access mode for NIC firmware storage | Merged, Oct 2026 |
| Mellanox/network-operator | \#3147 MTU setting for IPoIB networks | Merged, Oct 2026 |
| Mellanox/doca-driver-build | \#299 NFS tools installed on the host for NFS over RDMA | Merged, Sep 2026 |
| Mellanox/ipoib-cni | \#132 MTU support | Merged, Jun 2026 |
| kai-scheduler/KAI-Scheduler | \#1382 Security contexts for the pods that reserve GPUs | Merged, Apr 2026 |
| kai-scheduler/KAI-Scheduler | \#857 Queue validator | Merged, Mar 2026 |
| Mellanox/network-operator | \#2070 One global configuration for the NIC cluster policy | Merged, Mar 2026 |
| Mellanox/network-operator | \#2035 Pods restart on RDMA, SR-IOV and Multus changes | Merged, Jan 2026 |

Under the table: Status as on GitHub, December 2026.

**Old WattPlane links.** WattPlane used to be a section on this page. Any visit to /open-source#wattplane goes to /wattplane. On a full page load, a script in the page head replaces the address before anything paints. On a navigation inside the site, the page does the same.

### 4.8 Partners (/partners)

One card per partner: what they do, their logo, who leads it and their site. Then an invitation to partner with BaaZ.

Title tag: GPU Infrastructure Partners \| BaaZ  
Meta description: The partners BaaZ builds with: site management and cooling, and observability, around GPU clusters we take from bare metal to running models.  
og:title and og image: not set by the page. og:title is the title tag; the image is the site default (img/og-default.png).

Menu button: Talk to us (the default), opens the booking page.

**Eyebrow:** Partners

**H1:** The people we build with.

**Lead:** BaaZ takes installed GPUs from bare metal to running models. For the work around that, we bring in partners who do it every day.

**The partners.** One card per entry in the `PARTNERS` array in src/pages/partners/index.jsx, in that order. The partner names, logos, leads and links live only in that array; this spec does not repeat them. Cards sit side by side on desktop (each at least 300 px wide) and one per row on a phone (below 640 px). Each card, top to bottom:

- **Area label.** A gray eyebrow, from `area`.
- **H2 (no anchor).** The partner's logo on a light plate, because the logos are dark marks. The logo is the only content of the H2. Its alt text is the partner's name, from `name`. The heading shows no name as text; the name appears as text only in the Visit link.
- **One line.** From `body`.
- **Led by.** A thin rule, then "Led by <lead's name>." The name links to the lead's LinkedIn profile in a new tab, with the label "<lead's name> on LinkedIn". Shown only when the entry has a `lead`.
- **Visit link.** "Visit <partner's name>" with an external-link arrow icon, at the foot of the card, to the partner's site in a new tab. Shown only when the entry has a `url`.

The cards today, in order. Both have a lead and a site link.

| Area label | One line |
|---|---|
| Site management and cooling | Data center planning, cooling and chilling, and site management for GPU deployments. |
| Observability | Observability data lake for agents, apps and systems. |

To add a partner: add an entry to `PARTNERS` (area, name, logo with its width and height, body, lead, url) and put its logo file in static/img/partners/.

**Closing box. H2 (no anchor):** Partner with BaaZ  
We work with companies whose expertise complements ours in building and running GPU compute. To discuss working together, connect with us.  
Button: Connect with us. It opens the booking page (cal.com/baazhq) in a new tab.

### 4.9 About (/about)

Title tag: About the GPU Infrastructure Engineering Team \| BaaZ  
Meta description: BaaZ is an engineering team for GPU infrastructure: distributed GPU compute at energy sites and GPU clusters in racks, from bare metal to models.  
og:title and og image: not set by the page. og:title is the title tag; the image is the site default (img/og-default.png).  
Structured data: Person, @id https://baaz.dev/#founder, the founder's name, jobTitle "Founder and Principal Engineer, GPU Engineering", url https://baaz.dev/about, worksFor BaaZ (by its @id), and the founder's LinkedIn and GitHub profiles as sameAs.

Menu button: Talk to us (the default), opens the booking page.

**Eyebrow:** About BaaZ

**H1:** An engineering team for GPU infrastructure.

**Lead:** We build and run distributed GPU compute at energy sites and GPU clusters in racks, from bare metal to running models, for the companies that own them. Whoever you meet on the first call works on the project.

Under it, in small type: Founded by Adheip Singh, Principal Engineer, GPU Engineering.  
Link, under that line: See our open-source work (/open-source).  
Then, in small type: Engineering from India.

**Closing card. H2 (no anchor):** Talk to the engineers who would build it.  
Button: Talk to us. It opens the booking page (cal.com/baazhq) in a new tab.

The page has no other sections. No element has the id partners: the old "Working with partners" section is gone, and the partners have their own page (4.8).

### 4.10 Contact (/contact)

Title tag: Contact Our GPU Infrastructure Engineers \| BaaZ  
Meta description: Contact BaaZ about GPU clusters in racks or GPU compute at energy sites. One line about the deployment is enough to start.  
og:title and og image: not set by the page. og:title is the title tag; the image is the site default (img/og-default.png).

Menu button: Talk to us (the default), opens the booking page.

**H1:** Let's talk.

**Lead:** No sales pitch. Just a conversation about what you're trying to do and whether we can help.

Above the booking page: Tell us which it is: GPU clusters in racks, or GPU compute at energy sites. One line about the deployment is enough.

Booking page: the booking page (cal.com/baazhq) embedded in its dark theme, 700 px tall, with the frame title "Schedule a call with BaaZ".

**H2 (set in the small heading size):** Other ways to reach us  
Button: LinkedIn, with the LinkedIn icon. It goes to linkedin.com/company/baazhq in a new tab. The button is centered. On a phone it is as wide as the column, up to 200 px.

There is no email-capture block on the page.

### 4.11 Blog (/blog)

Title tag: GPU Infrastructure Blog \| BaaZ  
Meta description: Technical deep-dives on GPU infrastructure, distributed training, RDMA networking, and Kubernetes for AI workloads.  
og:title and og image: not set by the page. og:title is the title tag; the image is the site default (img/og-default.png). The title and description come from the blog options in docusaurus.config.js.

Menu button: Talk to us (the default), opens the booking page.

**Eyebrow:** Blog

**H1:** GPU Infrastructure Blog

**Lead:** Technical deep-dives on GPU infrastructure, distributed training, RDMA networking, and Kubernetes for AI workloads.

Search box, placeholder "Search blogs...". Once something is typed, a clear button appears (screen readers hear "Clear search"). It matches the title, the description and the tags, in the browser.

Filter tabs, each with its post count: All Posts · GPU Infrastructure · AI Networking · Kubernetes · SaaS & Control Planes. The tabs filter on the posts' topic tags, not on the three door tags: GPU Infrastructure (gpu, distributed-training, nvlink, pcie, power-management), AI Networking (networking, infiniband, rdma, mellanox, network-analysis), Kubernetes (kubernetes, operator), SaaS & Control Planes (control-planes, saas).

While a tab other than All Posts or a search is active, a line reads "<n> articles" ("1 article" for one), then ` matching "<search>"` and ` in <tab>`, with a "Clear filters" button. When nothing matches: "No articles found" (H3), "Try adjusting your search or filter to find what you're looking for." and a "View all articles" button.

Posts are newest first, by their `date`. Two posts on one day would list in file order, so a date can carry a UTC time, and the later post has the later time: DAC (2026-09-16T10:00) before ECMP (2026-09-16T14:00), and Not a Data Center (2027-01-01) before Why We Built WattPlane (2027-01-01T12:00). The post page and the cards show the day only. On All Posts with no search, the newest post is a large featured card and the rest form a grid. Each card has: the post's card image, static/img/blog/<slug>.svg, with empty alt; a "GPU" badge when the post has a GPU tag; the date (for example "Sep 16, 2026", in UTC), then "<n> min read"; the title as an H2 link that covers the whole card; the description, cut at 150 characters with "..."; and up to three tag links.

Tag index (/blog/tags): eyebrow Blog, H1 "Tags", the tags grouped by first letter, each a pill with its count. Tag page (/blog/tags/<tag>): eyebrow Blog, H1 `<n> posts tagged with "<tag>"` (`One post tagged with "<tag>"` for one), the link "View All Tags", then the cards. Both carry robots "noindex, follow".

Post page: the tags as pills, the title (H1), then one line: date · "<n> min read" · author. Then the post, the end block and Related reading (section 7).

### 4.12 Page not found (404)

Title tag: Page Not Found \| BaaZ. Robots: noindex. The site menu and footer, then:

**H1:** Page Not Found

We could not find what you were looking for.

Please contact the owner of the site that linked you to the original URL and let them know their link is broken.

## 5. SEO notes

- **Titles and descriptions.** Each page passes its own title and description to `Layout`. The title tag is that title, then " \| BaaZ" (`titleDelimiter` in docusaurus.config.js), on /wattplane too (section 9). A WattPlane docs page's title tag is its own title, then " \| WattPlane docs \| BaaZ", and its description is its first paragraph (4.6). No two indexable pages share a description, the docs pages included; scripts/build-check.sh fails if they do. The /blog page takes its title and description from the blog options in docusaurus.config.js: "GPU Infrastructure Blog" and "Technical deep-dives on GPU infrastructure, distributed training, RDMA networking, and Kubernetes for AI workloads." Pages that set no description of their own (the 404 page, the tag index and the tag pages) carry the site default from `themeConfig.metadata`: "BaaZ does the engineering for distributed GPU compute at energy sites and GPU clusters in racks, from bare metal to running models." `themeConfig.metadata` also sets author "BaaZ" and the Google site-verification tag.
- **Canonical.** No page sets its own. Docusaurus writes exactly one self-canonical on every page: https://baaz.dev plus the path, with no trailing slash (the home page's is https://baaz.dev/). `trailingSlash: false` is set in docusaurus.config.js and in vercel.json, with `cleanUrls`. og:url and the hreflang `en` and `x-default` alternates carry the same URL. A URL with a trailing slash gets a 308 to the slashless one. www.baaz.dev gets a 301 to baaz.dev for every path (vercel.json).
- **Robots.** Every page carries robots "index, follow" (`themeConfig.metadata`). The tag index and the tag pages carry "noindex, follow". The 404 page carries "noindex". `NOINDEX_TAGS` in src/theme/BlogPostItem is empty, so every post is indexable. static/robots.txt allows everything and names the sitemap. static/llms.txt, served at /llms.txt, sums up BaaZ in a few sentences (what it does, who owns the hardware, and that it builds with open-source software) and links the main pages, the blog, the case study and /contact, each with one line, for language models that read the site. It does not name WattPlane and does not link to /wattplane or the docs.
- **Sitemap.** The classic preset's sitemap at /sitemap.xml: changefreq weekly, priority 0.5, ignoring /blog/tags, /blog/tags/** and /blog/archive. The plugin also leaves out the 404 page and any page whose robots tag says noindex. The archive page is not built (`archiveBasePath: null`), and /blog/archive returns a 301 to /blog. The sitemap lists every page under src/pages, every post and every page of the WattPlane docs: /, /services, /networking, /distributed-gpu-compute, /case-studies/rdma-kubernetes, /wattplane, /open-source, /partners, /about, /contact and /blog; then /wattplane/docs and the 17 pages under it. scripts/build-check.sh fails if the docs addresses in it are not the docs home and every page of wattplane-docs.map.json. Confirm that none of the retired URLs in section 3 is in it.
- **Feeds.** The blog publishes an RSS feed at /blog/rss.xml, an Atom feed at /blog/atom.xml and a JSON feed at /blog/feed.json (`feedOptions` type all). All three are titled "BaaZ GPU Infrastructure Blog" and use the blog description. The RSS and Atom feeds carry the copyright line "Copyright <current year> BaaZ"; the JSON feed has no copyright field.
- **Structured data.** All of it is JSON-LD. BaaZ is described once, in the home page's Organization block, @id https://baaz.dev/#organization. Every other block that refers to BaaZ points at that @id. Where a block also names BaaZ, it repeats only the name and url; the BlogPosting publisher also keeps the logo. The founder is https://baaz.dev/#founder.
  - Every page: WebSite (@id https://baaz.dev/#website, name BaaZ, url https://baaz.dev, publisher BaaZ by its @id), from `headTags` in docusaurus.config.js.
  - Home only: Organization, in src/pages/index.js, @id https://baaz.dev/#organization. It carries the name BaaZ, the url, the logo /img/logo-square.png and the page's meta description. It also carries the founder as a Person (@id https://baaz.dev/#founder, jobTitle "Founder and Principal Engineer, GPU Engineering", url https://baaz.dev/about) with LinkedIn and GitHub profiles, the company's LinkedIn and GitHub pages, a sales contactPoint at the booking page, and areaServed Worldwide.
  - /services: Service with name "GPU infrastructure consulting and services", serviceType "GPU infrastructure consulting", url https://baaz.dev/services, provider BaaZ (by its @id) and areaServed Worldwide.
  - /networking: Service with name "GPU Cluster Audit", url https://baaz.dev/networking, provider BaaZ (by its @id) and areaServed Worldwide.
  - /distributed-gpu-compute: Service with name "Distributed GPU compute at energy sites", alternateName "Behind-the-meter GPU compute", url https://baaz.dev/distributed-gpu-compute, provider BaaZ (by its @id) and areaServed Worldwide.
  - /about: Person, @id https://baaz.dev/#founder, with the founder's name, jobTitle "Founder and Principal Engineer, GPU Engineering", url https://baaz.dev/about, worksFor BaaZ (by its @id), and the founder's LinkedIn and GitHub profiles as sameAs.
  - BreadcrumbList on every page except the home page, blog posts, tag pages, the pages under /wattplane/docs and the 404 page, from src/theme/Root.js. It starts with Home, then adds one item per path segment, named from `SEGMENT_NAMES`: services › Services, networking › Networking, distributed-gpu-compute › Distributed GPU compute, open-source › Open source, wattplane › WattPlane, partners › Partners, about › About, contact › Contact, blog › Blog. A segment that is not listed is title-cased from its slug, so the docs home reads Home › WattPlane › Docs. `TRAILS` overrides the case study to Home › Networking › Case study, which matches its visible breadcrumb. The pages under /wattplane/docs get none from Root.js: each carries the theme's breadcrumbs as BreadcrumbList microdata (4.6).
  - Each blog post, on the post's own page only (src/theme/BlogPostItem): BlogPosting and a BreadcrumbList of Home › Blog › the post title. BlogPosting carries the headline, the description, the image from the post's `image` (the site default if it has none), datePublished, dateModified (from an optional `updated` date, else the publish date), the author from blog/authors.yml (with @id https://baaz.dev/#founder when the author's url is https://baaz.dev/about; any other author is a Person of their own, with a url only if authors.yml gives one), and BaaZ as publisher (by its @id) with logo-square.png.
  - FAQPage: none. No page or post has an FAQ section (section 1), and scripts/build-check.sh fails on FAQPage markup or on a heading that reads FAQ, FAQs, Frequently asked questions or Common questions.
- **Open Graph.** Every page gets og:type website, og:site_name BaaZ, og:locale en_US, twitter:card summary_large_image and twitter:site @baazhq (`themeConfig.metadata`). A blog post gets og:type article instead, from the blog theme. The default image is img/og-default.png (`themeConfig.image`). A page's og:title is its title tag unless the page sets its own, and only /networking does. Pages set their image with `<PageMetadata image=... />`.

| Page | og:image | og:title |
|---|---|---|
| / | /img/og-default.png (site default) | Title tag |
| /services | /img/og-default.png (set by the page) | Title tag |
| /networking | /img/og-networking.png | One GPU cluster, three kinds of traffic |
| /distributed-gpu-compute | /img/og-energy-sites.png | Title tag |
| /wattplane | /img/og-wattplane.png | Title tag |
| /wattplane/docs and its pages | /img/og-default.png (site default) | Title tag |
| /open-source, /partners, /about, /contact, /case-studies/rdma-kubernetes, /blog | /img/og-default.png (site default) | Title tag |
| Each blog post | Its own `image` PNG | Title tag |

All four files are in static/img at 1200 × 630.

- og-default.png: the white BaaZ bird mark in a blue circle on navy.
- og-networking.png: a light card with the BaaZ logo, "GPU CLUSTER NETWORKING ON KUBERNETES", the headline "One GPU cluster, / three kinds of traffic" and the traffic drawing from the page.
- og-energy-sites.png: a dark card with the mark, "DISTRIBUTED GPU COMPUTE AT ENERGY SITES", "GPU pods at energy sites, run as one fleet.", "We start once the pods are in place." and the five stages as cards, 01 Bring-up to 05 Operate. The headline on the card is the H1 as it read before 25 Dec, without "Your" (section 9).
- og-wattplane.png: a dark card with the mark, "WATTPLANE" in the accent at the top right, "More work from every kWh.", the lead's first sentence, "WattPlane sets the power limit of every GPU, so that a site's GPUs stay inside the power the site has at that moment.", and, in a bordered box, the top of the page's drawing of one WattPlane and three sites.

- **Primary terms.** Use each one where it reads naturally, and nowhere else.
  - Home: "Distributed GPU compute at energy sites" and "GPU clusters", in the title tag, the H1 and the meta description.
  - /services: "GPU infrastructure consulting" in the title tag and at the start of the meta description, and "from bare metal to" in the title tag and the H1. "Consulting" is in no heading and no body copy.
  - /networking: "GPU cluster networking on Kubernetes" in the title tag and the eyebrow.
  - /distributed-gpu-compute: "Behind-the-meter GPU compute" in the title tag. "Distributed GPU compute at energy sites" at the start of the meta description and in the eyebrow after "Solution · ". The home page's title tag already holds "Distributed GPU compute at energy sites", so this page's title takes the term its readers search instead. The H1 and the lead repeat neither, and "behind-the-meter" is in no heading and no body copy. The three kinds of site are named in the opening card and in the menu line under Energy sites, not in the title tag or the meta description.
  - /wattplane: "WattPlane" and "open-source GPU power management for energy sites" in the title tag. "WattPlane" also starts the meta description and the lead.
  - /open-source: "Open-source GPU infrastructure" in the title tag and the H1.
- **Internal links.** Between them, the menu and the footer link to every page except the case study and the WattPlane docs, which /wattplane and the WattPlane bar link to. /contact is in the footer only, not the menu. The footer's Services column links to /services#bare-metal-and-gpu-systems, /services#network-and-platform and /services#workloads. Inside the pages:
  - Home: to /distributed-gpu-compute (two See the solution links, each stage card to #bringup, #connect, #power, #prove and #operate, and the GPU power control row of the drawing to #power), to /services (the See the services button, one See the services link, and each layer row of the drawing to its layer anchor) to /open-source (contribute to it, in the lead) and to /wattplane (WattPlane, in the Power stage card). The home page does not link to /networking in its body.
  - /services: to /open-source (the line under the lead), to /partners (See our partners) and to /distributed-gpu-compute (the Solution card).
  - /networking: to the three posts and the case study under From our blog, and to /open-source (See the full list).
  - /distributed-gpu-compute: to /open-source (the line under the lead), to /wattplane (WattPlane, in the Power stage's Sets row), and the stage rail, to its own five anchors.
  - The case study: its breadcrumb, to / and /networking.
  - /about: to /open-source (See our open-source work).
  - /open-source: to /wattplane (About WattPlane, in the WattPlane block). Its other links lead to GitHub.
  - /wattplane: to /wattplane/docs (Read the docs, and Docs in the bar), to /wattplane/docs/quick-start (Quick start), to /blog/why-we-built-wattplane (Why we built WattPlane) and to WattPlane's repository (View on GitHub, and GitHub in the bar). The bar's logo and Overview lead to the page itself.
  - The WattPlane docs: the docs bar, to /wattplane, /wattplane/docs and the repository; the sidebar, the breadcrumbs and Previous and Next, between the docs pages; the docs home, to each page and to /contact. The pages' own links are rewritten by the fetch (4.6).
  - /partners and /contact: no in-page links to other pages.
  - Every blog post's end block links to the landing page its tag belongs to. A post tagged archive links to both (section 7). Several posts also link to /networking, /networking#traffic or the case study in their text, and to other posts. The energy-sites posts link to /distributed-gpu-compute in their text: the PCIe post to #bringup, Not a Data Center in its last paragraph, and Why We Built WattPlane in its last section. Why We Built WattPlane also links to Not a Data Center in its second paragraph, and to WattPlane's repository and its README. Apart from the end block, four archive posts close with a line that links to the booking page (section 6).
  - /services#\<layer id\> lands on an empty anchor at the top of the drawing, and the page's script pulls that layer out and scrolls the drawing into view.

## 6. Forms

No form is on the site: no page or component renders a `<form>`. Every Talk to us, Book a GPU Cluster Audit, Book a free assessment and Connect with us button opens the booking page in a new tab. The one exception is the Talk to us button at the end of the WattPlane docs home, which goes to /contact in the same tab (4.6). The booking page is `BOOKING_URL` in src/components/Layout/Navbar.jsx (https://cal.com/baazhq). The same address is also written out in the /contact iframe, the home page's Organization markup and the closing line of four archive posts (the three Centralised Control Planes for SaaS posts and State Management for Infra Products Part 1). /contact embeds the booking page in an iframe (dark theme) titled "Schedule a call with BaaZ", with the page's one line above it. The only input on the site is the search box on the blog list. It filters the posts in the browser and sends nothing.

## 7. Build notes for the coding agent

Repository: github.com/AdheipSingh/datainfra-website, Docusaurus 2.4.1, deployed on Vercel. Run `npm ci`, then `npm run build`, or `npm run start` for a dev server. Work on a branch; the Vercel preview is the review. A build downloads the WattPlane docs from codeload.github.com (4.6), so it needs that host, or `WATTPLANE_DOCS_DIR` set to a local copy of WattPlane's docs/ folder. package-lock.json is the lockfile `npm ci` uses; pnpm-lock.yaml and yarn.lock are left over, and README.md still shows yarn commands. BaaZ-Website-Spec-For-AI-Agent.docx in the repository root is an older spec; where it and this file disagree, this file wins. lead-magnets/ holds outreach material that is not published, but the client-name check scans it. What is built, for whoever changes it next:

- **Pages.** Each page is a React component with its own CSS module. Each renders `<Navbar />` itself inside the theme `Layout`; the footer comes from the theme.
  - src/pages/index.js and index.module.css (home): HeroSystem (the home drawing), SiteChanges (the four picture cards of "What changes"), TalkToUs and ArrowIcon. The two cards are the `SHAPES` array, each with its icon, and the five stage cards the `STAGES` array; a stage takes its icon and color from `STAGE_MARKS`. A stage's `body` is a string, or words with a link in them (Power's WattPlane, `stageTextLink`). The card's H3 holds its link (`stageLink`), whose `::after` covers the whole card, and the link in the body sits above it (`z-index: 1`), so there is no link inside a link. The page holds the Organization JSON-LD. HeroSystem is built from HTML with small inline SVG pictures: its rows are the `ROWS` array, each with its icon and its color class, and the height of its columns on a wide screen (344 px) is set in both index.jsx, for the connectors, and styles.module.css.
  - src/pages/services/: LayerStack (the stack drawing, in LayerStack/StackArt.jsx, and the three layer cards), TalkToUs and ArrowIcon. A layer takes its icon and color from `LAYER_MARKS`, in the drawing's labels and on the cards. The partner-led rows are the `PARTNER_LED` array. The page holds the Service JSON-LD.
  - src/pages/networking/: LandingDiagram with `NETWORKING_DESKTOP` and `NETWORKING_MOBILE` from LandingDiagram/diagrams.js, ArrowIcon, trackCtaClick and `BOOKING_URL`. The page has its own `BookButton`, and passes its own menu button through `<Navbar cta={...} />`.
  - src/pages/distributed-gpu-compute/: TalkToUs and ArrowIcon. The page's `CTA`, "Book a free assessment", is the `label` of its TalkToUs button and the label it passes to the menu. The kinds of site are `SITE_KINDS`, the four-part picture is `PARTS`, the problem rows are `PROBLEMS` and the services are `SERVICES`. The five stages are the `STAGES` array; each renders as a section whose id is the stage's id, and takes its icon and color from `STAGE_MARKS`, in the stage rail and in its eyebrow. A stage with a `link` shows it under its YOU GET box; no stage has one. A row's text is a string, or words with a link in them: the Power stage's Sets row, with its link to /wattplane. A stage with `drawing` shows the day drawing under its rows (the Power stage): the `DayDrawing` function, an inline SVG whose two lines are `DAY_SUPPLY` and `DAY_GPU`. The page holds the Service JSON-LD.
  - src/pages/wattplane/ (4.5): ArrowIcon, BoltIcon and TalkToUs, the WattPlane bar (src/wattplane/DocsBar, with `overview`), ThemedImage for the drawing, and wattplane-docs.map.json for the addresses of the docs, the quick start and the repository. The four points are the `POINTS` array, each with its icon and its tone class; the sun, the shield and the plug are drawn in the file. The page sets its og image with `<PageMetadata image="/img/og-wattplane.png" />`. The one color written out in styles.module.css is the frame behind the result picture, the console's own page color.
  - src/pages/open-source/: ArrowIcon, in the WattPlane block (`WATTPLANE_REPO` is its GitHub address), which reuses the layout of the pull request table's head (`contribHead`, with `ownBox`). The layer table is the `STACK` array, and each project's changes are read from `PULLS`. The pull request table is the `PULLS` array, and the three counters count it. A `#wattplane` hash goes to /wattplane: a head script handles a page load, and an effect handles navigation inside the site.
  - src/pages/partners/: ArrowIcon and `BOOKING_URL`. The partners are the `PARTNERS` array: area, name, logo (under static/img/partners/), the one-line body, the lead with a link, and the partner's site. The names live there and nowhere else in the spec.
  - src/pages/about/: TalkToUs and ArrowIcon. The page holds the founder's Person JSON-LD.
  - src/pages/contact/: the booking embed, and no shared component.
  - src/pages/case-studies/rdma-kubernetes/: RdmaWriteUp (the case study body and its diagrams), inside a `.site` wrapper.
- **Shared components (src/components).**
  - In use: Layout (Navbar and Footer; the docs take the Navbar through src/theme/DocPage/Layout), ui (ArrowIcon, TalkToUs, trackCtaClick, the icons and the marks), HeroSystem and SiteChanges (home), LayerStack (/services), LandingDiagram (/networking; diagrams.js now holds only the networking drawing) and RdmaWriteUp (the case study). ArticleEndBlock and RelatedPosts are used on blog post pages, through src/theme/BlogPostItem.
  - ui/Icons.jsx holds the site's small icons: bolt, chip, three linked nodes, play, check, gear, map pin and rack. Each takes its color from the text around it and is hidden from screen readers. ui/marks.js says which icon and which color each layer (`LAYER_MARKS`) and each stage (`STAGE_MARKS`) carries, and every page takes them from there, so change a layer's or a stage's icon or color in that one file. The home drawing, /services and the five stages share the same icons.
  - src/wattplane/ holds what the site adds to WattPlane: DocsBar (the WattPlane bar, on /wattplane and on every docs page), DocsHome and docs-home.mdx (the docs home), and wrapTables and wrapDiagrams (the rehype plugins of the docs). Section 4.6 describes each.
  - TerminalWindow, Installation and GoInstallation are registered for MDX in src/theme/MDXComponents.js, but no post uses them now.
  - FAQSection and ServiceCTA were removed on 16 Dec 2026, with the FAQ sections and old-service panels the blog posts used them for.
  - Do not add a technologies list, an FAQ or a process-steps component to a page. The layer table on /open-source is the one list of projects. The five-stage lifecycle on the home and energy-sites pages is the only process graphic; the four-part picture and the day drawing on the energy-sites page are not process graphics (section 1).
- **Menu.** The menu is src/components/Layout/Navbar.jsx, not docusaurus.config.js; custom.css hides the theme navbar.
  - `NAV_LINKS`: Services, a plain link to /services; Solutions for, a `NavMenu` dropdown holding Energy sites and GPU cluster networking, each with a `note` (the line under its label, shown in the dropdown and in the phone menu); Open source, a dropdown built the same way, holding WattPlane and Projects and pull requests, each with a `note`; and Company, a dropdown holding About, Partners and Blog. There is no Software menu, and WattPlane is never under Solutions for.
  - A dropdown opens on a click or tap, on Enter or Space, and on mouse hover. It closes on Escape, a press outside, focus leaving it, choosing an item, and a route change. Its button is marked current on any of its pages. A page counts as an entry's when its address is the entry's or starts with it and a slash (`isActive`), so the docs pages count as WattPlane's.
  - The menu button is the `cta` prop, `{ label, href }`. Its default is `DEFAULT_CTA`: "Talk to us" to `BOOKING_URL`. An external href opens in a new tab. Two pages pass their own button: /networking, "Book a GPU Cluster Audit", and /distributed-gpu-compute, "Book a free assessment".
  - The phone menu shows at 960px and below, or at 1080px and below when the label is longer than 14 characters. A label of 14 characters or fewer stays in the top bar. A longer one becomes the first item of the open menu, where the three groups show under their names.
- **Footer.** The footer is src/components/Layout/Footer.jsx. The swizzled src/theme/Footer renders it on every page and also adds Vercel Analytics.
  - The brand block has the mark, the tagline and a small ghost Talk to us button.
  - The four columns come from `COLUMNS`: Services (the three layers, each linking to /services#\<layer id\>), Solutions (the two solution pages), Open source (WattPlane, Projects and pull requests, and GitHub) and Company (with Contact and LinkedIn).
  - The bottom row has the © year and BaaZ, "Engineering from India", and the GitHub and LinkedIn icons. Under it, a large decorative mark is cut off at the bottom edge.
- **Blog theme.**
  - src/theme/BlogLayout renders the site Navbar once, above the blog column. A post sits in a 720px column, with the table of contents beside it on wide screens.
  - These are also swizzled: BlogListPage (category tabs and a search box; each card's image is static/img/blog/\<slug\>.svg), BlogTagsListPage and BlogTagsPostsPage (noindex, follow), and BlogPostItem. BlogPostItem adds the structured data and the end block; its Header shows the tags as pills, the title, and one line with the date, reading time and author; its Footer is hidden on post pages.
  - MDXComponents puts every markdown image in a post on a light panel (`.blog-figure`), dark drawings included.
  - A picture a post shows with `ThemedImage` is not a markdown image, so it has no panel. It sits directly in the post body, with a paragraph's space under it (custom.css). Two posts do this, each with its own `Picture` helper: Not a Data Center builds a dark and a light path from a name (static/img/blog/not-a-data-centre/), and Why We Built WattPlane has one picture (many-sites-dark.svg and many-sites-light.svg in static/img/blog/why-we-built-wattplane/). Each picture is on a line of its own, outside any paragraph. Why We Built WattPlane's second picture, results.png, is a markdown image and sits on the light panel.
  - src/theme/ThemedImage wraps Docusaurus's ThemedImage, for every ThemedImage on the site. While the theme switch is off and the reader's system theme is ignored (`disableSwitch` true, `respectPrefersColorScheme` false), as now, it renders one plain image, the default theme's, so the page HTML, the feeds and readers without JavaScript get each picture once, and the light files are never shown. Otherwise it is Docusaurus's own component. The drawing on /wattplane and the WattPlane logo in the WattPlane bar go through it too, so they show their dark files.
  - Blog options in docusaurus.config.js: 21 posts per list page (`postsPerPage`), no blog sidebar (`blogSidebarCount: 0`), and a reading time on every post (`showReadingTime`).
  - blog/authors.yml: two authors. Adheip Singh, the founder, has url https://baaz.dev/about, so his posts point at #founder. Gurjot Kaur, who wrote Getting Started with Secondary Networks in Kubernetes, has a name only: her name on the post is not a link, and her BlogPosting author is a Person of her own. Only the founder's entry uses /about.
- **Docs theme.** src/theme/DocPage/Layout (ejected), src/theme/DocItem/Metadata, src/theme/DocBreadcrumbs and src/theme/DocBreadcrumbs/Items/Home are there for the WattPlane docs, the site's only docs (4.6). The docs plugin, its sidebars file, the map, the fetch, the Mermaid theme and wattplane-docs.css are described there too.
- **NotFound and Root.** src/theme/NotFound.js is Docusaurus's own 404 text ("Page Not Found") with the site Navbar, set to noindex. src/theme/Root.js adds the BreadcrumbList (section 5) and a gtag stub.
- **Analytics.** Google Analytics comes through the preset's gtag option (anonymized IP), and Vercel Analytics through src/theme/Footer. Three booking buttons send one Google Analytics event on each click, `gtag("event", "cta_click", { cta_label, page_path })`, with the button text and `window.location.pathname`: Talk to us (src/components/ui/TalkToUs.jsx, wherever it appears, the footer included; on /distributed-gpu-compute it carries that page's label, "Book a free assessment"), the menu button (CtaLink in src/components/Layout/Navbar.jsx, in the bar and in the phone menu) and BookButton on /networking. On /wattplane the closing Talk to us is TalkToUs, so it sends the event. Connect with us on /partners also opens the booking page but sends no event, and the Talk to us at the end of the WattPlane docs home, a plain link to /contact, sends none either. The three share src/components/ui/trackCtaClick.js, which never prevents or delays the click.
- **Design tokens and global classes.** These live in src/css/custom.css. The site is dark only: `colorMode` is dark with no switch.
  - Tokens on `:root`, all named `--bz-*`. Surfaces: `--bz-bg`, `--bz-panel`, `--bz-panel-deep`, `--bz-panel-hover` and `--bz-footer`. Text: `--bz-ink`, `--bz-ink-2`, `--bz-quiet` and `--bz-faint`. Lines: `--bz-line` to `--bz-line-strong`. Accent: `--bz-accent` (#5B8CFF), `--bz-accent-soft`, `--bz-accent-line`, `--bz-accent-wash` and `--bz-accent-wash-2`. Status: `--bz-ok` and `--bz-warn`, each with a `-wash` variant (the open-source pills use them). The home page's drawings use these two, the accent and `--bz-violet` as their four colors. `--bz-rose` is a fifth, used only by the Operate stage. The tone classes (`bz-tone--green`, `--blue`, `--amber`, `--violet` and `--rose`) set two variables, `--tone` and `--tone-wash`, and nothing else; the element that carries one decides what to color. Type: `--bz-sans` (Geist) and `--bz-mono` (Geist Mono). Layout: `--bz-container` (1200px) and `--bz-gutter` (32px).
  - Older token names (`--bg`, `--text`, `--accent` and others) point at the `--bz-*` tokens for older styles, and the Infima variables are set to them as well.
  - Global classes, used without a wrapper: `.bz-container`, `.bz-section` (`.bz-section--72`), `.bz-rule`, `.bz-eyebrow` (`.bz-eyebrow--accent`), `.bz-label`, `.bz-h1` (`.bz-h1--60`, `.bz-h1--68`), `.bz-h2` (`.bz-h2--40`), `.bz-h3`, `.bz-lead`, `.bz-btn` (`.bz-btn--primary`, `.bz-btn--ghost`, `.bz-btn--sm`), `.bz-link-arrow`, `.bz-link-quiet`, `.bz-link-inline` (a link inside a sentence, in the sentence's own color with a faint underline) and `.bz-arrow`. Phone sizes apply below 640px. Modifiers win by specificity, never by source order.
  - `.blog-figure` is the light panel for markdown images in posts. `.blog-wrapper .markdown > img` gives a picture shown with ThemedImage a paragraph's space under it, and makes it a block unless it is Docusaurus's own ThemedImage. The older `.site` component system is still in the file, and only the case study body uses it. src/css/v-main.css is not imported anywhere.
  - src/css/wattplane-docs.css is the second `customCss` file. It styles the WattPlane docs only: every rule in it starts with html.plugin-id-wattplane (4.6).
  - Fonts: Geist and Geist Mono, self-hosted in static/fonts and preloaded. Their `@font-face` rules are in `headTags` in docusaurus.config.js.
- **Static images.**
  - static/img: the four social cards (og-default.png, og-networking.png, og-energy-sites.png and og-wattplane.png, all 1200 × 630); logo-mark-white.png (menu and footer); logo-square.png (the structured-data logo); and favicon.png, with favicon.ico in static/. Also the diagram-01 to diagram-04 SVGs (the case study) and the PNG diagrams used by the archive SaaS posts. baazLogo.png, druid.png, pinot.png, logo-vector.png, logo-white.png and saas.png are referenced nowhere.
  - static/img/blog: each post's PNG `image`, its SVG card, and the SVG figures inside the posts. Not a Data Center keeps its pictures in a folder of its own (not-a-data-centre/: the folder and the picture files in it keep their first names, so their addresses stay, while its card and share picture follow the post's address, a -dark and a -light file per picture), and so does Why We Built WattPlane (why-we-built-wattplane/: many-sites-dark and many-sites-light, and results.png, a copy of docs/img/results.png from WattPlane's repository, taken on 1 Jan 2027).
  - static/img/wattplane: the pictures of /wattplane and of the WattPlane bar. many-sites-dark.svg and many-sites-light.svg, the drawing of one WattPlane and three sites, came with the owner's brief. logo-dark.svg (light ink, for a dark page) and logo-light.svg (dark ink) are the WattPlane logo. result.png is the cut result picture (4.5).
  - static/img/partners: the two partner logos, named in `PARTNERS`.
- **Redirects.** Redirects go in vercel.json under `redirects`, status 301, with and without a trailing slash, as the existing entries do.
  - Today's redirects: /demo to /contact; the five old /services/... pages and /audit to /networking and its anchors; /case-studies to /case-studies/rdma-kubernetes; /solutions, /solutions/distributed-gpu-compute-energy-sites and /energy to /distributed-gpu-compute; /blog/archive to /blog; one renamed SaaS post; and www.baaz.dev to baaz.dev for every path.
  - /services and /partners are pages now, not redirects.
  - vercel.json also sets `cleanUrls`, `trailingSlash: false`, and a one-year immutable cache on /assets/.
  - Add every new page and every redirect to scripts/seo-check.sh.
- **Forms.** There are none on the site (section 6).
- **Build scripts.** In package.json, `build` runs scripts/fetch-wattplane-docs.mjs, then scripts/client-check.mjs, then scripts/blog-check.mjs, then `docusaurus build` with `WEBPACK_URL_LOADER_LIMIT=0` so that no image is inlined. Each step runs only if the one before it passed. There is no `prebuild`: all four steps are in `build`, so they run in every `npm run build`, on Vercel too. `start` runs the fetch, then the dev server. docusaurus.config.js sets `onBrokenLinks` and `onBrokenMarkdownLinks` to throw.
  - **Docs fetch.** scripts/fetch-wattplane-docs.mjs puts the WattPlane docs into wattplane-docs/ and stops the build on a fault (4.6).
  - **Client-name check.** scripts/client-check.mjs fails the build if any name from the `CLIENT_NAMES` environment variable appears in a text file under src/, blog/, static/ or lead-magnets/, or under wattplane-docs/, the fetched WattPlane docs, which the fetch puts there first (the check skips the folder when it is not there). The list is comma-separated and set in the Vercel project, never in the repository. Matching ignores case and works across line breaks and non-breaking spaces. A hit prints the file, the line and the entry number, not the name. With the variable unset, the check warns and passes.
  - **Blog check.** scripts/blog-check.mjs fails the build unless every post under blog/ has all of these: exactly one of the tags networking, energy-sites and archive; a `date`; a `description` that no other post uses (one over 160 characters only warns); an `image` that is a PNG under /img/ and exists in static/; a card at static/img/blog/\<slug\>.svg; and an entry in src/components/ArticleEndBlock/postIndex.js whose door matches the post's tag.
  - **Build check.** scripts/build-check.sh runs by hand after a build (`npm run build && scripts/build-check.sh`); it is not in package.json. On the built pages it checks:
    - The WattPlane docs: as many pages as the docs home and the pages of wattplane-docs.map.json, the same number of docs addresses in the sitemap, the class plugin-id-wattplane on every docs page and on no other page. The docs pages also get every check below that an indexable page gets.
    - One robots tag, "index, follow", on every indexable page, and "noindex, follow" on the tag pages.
    - The 404 page is noindex, and no /blog/archive page is built.
    - No BlogPosting markup on the list or tag pages.
    - Exactly one h1, a PNG og:image and no inlined image on every indexable page.
    - No two pages share a description, and the home page has no keywords tag.
    - No font URL inside the built CSS.
    - No old banner text, no dead saas-infra-part-2 link and no MDX comment showing as text.
    - No FAQPage markup, no heading that reads FAQ, FAQs, Frequently asked questions or Common questions, and not the 17 Nov line "designs GPU data centers".
    - On /services, an element for each layer anchor: bare-metal-and-gpu-systems, network-and-platform and workloads.
    - The two lines of the networking headline are separated by a space.
  - **SEO script.** `scripts/seo-check.sh <base URL>` (default https://baaz.dev) runs by hand. It checks for:
    - 200 on every page, the two blog feeds, robots.txt, llms.txt and the sitemap, and 404 on two missing ones.
    - 200 on /wattplane, on /wattplane/docs and on every page of wattplane-docs.map.json, read from the map.
    - 301 on /demo and on every pair in section 3, with and without a slash.
    - 308 on /about/ and on /wattplane/.
    - noindex on a tag page.
    - No X-Robots-Tag header, and 200 for a Googlebot user agent.
    - Every sitemap entry: 200, no redirect and exactly one self-canonical.

    The http and www checks run only against https://baaz.dev. The sitemap lists baaz.dev URLs, so the last section checks production even when the script is given the preview. Against a preview, the X-Robots-Tag check fails: Vercel sends `X-Robots-Tag: noindex` on every preview deployment. Production sends none. The trailing-slash rows fail too (section 9).
  - **Other scripts.** scripts/tag-check.mjs uses a headless browser (Playwright, which is not installed) to check that Vercel Analytics and Google Analytics fire on the given URLs. scripts/gen-inventory.sh was a one-off snapshot of old URLs into seo/inventory/legacy-urls.csv.
- **Blog tags.** Every post carries exactly one of networking, energy-sites or archive (the blog check). The end block, src/components/ArticleEndBlock, follows the tag:
  - Networking posts get "The GPU Cluster Audit", then "Two weeks on a cluster you already run. We test each path under load, fix what is safe to fix, and hand you the rest as a plan.", then "Networking →" to /networking#audit.
  - Energy-sites posts get "Planning GPU compute at your energy sites?", then "Tell us about the sites. In one call we will tell you what it would take.", then "Distributed GPU compute →" to /distributed-gpu-compute.
  - Archive posts get "BaaZ now does the engineering for distributed GPU compute at energy sites and GPU clusters in racks, from bare metal to running models." and both links, "Networking →" and "Distributed GPU compute →".
  - Under each end block, "Related reading" lists up to three entries behind the same door, from postIndex.js. An energy-sites post is topped up from networking while there are too few energy-sites entries. Add every new post there.

## 8. Before every release

- No client is named anywhere. The build runs with the real `CLIENT_NAMES` list, set in the Vercel project, and the client-name check passes. A local build without the list only warns.
- `npm run build` passes: the docs fetch, the client-name check, the blog check and broken links. scripts/build-check.sh passes on its output.
- The WattPlane docs are built from WattPlane's repository at the tag in wattplane-docs.ref, with `WATTPLANE_DOCS_DIR` unset. No page of them is committed: wattplane-docs/ is git-ignored. The docs bar shows the same tag.
- scripts/seo-check.sh passes against the Vercel preview for status and redirects. After the deploy it passes against https://baaz.dev for the host, header and sitemap checks. Every new page and every new 301 is in vercel.json and in the script.
- Every contribution listed links to a merged change and is worded "we contribute to", never as ours. Open pull requests appear only on /open-source: in its pull request table, marked Open, and as a count in its layer table.
- The /open-source table matches GitHub. Each status and month is current, and a merged pull request shows its merge month. A pull request closed without a merge is removed. The line under the table ("Status as on GitHub, December 2026.") names the month of the check.
- No figure on the site that BaaZ cannot back with its own delivery: no utilization, speed-up, cost or fleet-size numbers, and no "proven" or "in production" for the energy-sites work. The WattPlane console's result picture, on /wattplane and in Why We Built WattPlane, is an exception the owner kept (section 9).
- No page reads as if BaaZ rents out GPUs, sells hardware or sells software. Nothing says BaaZ "runs" compute without saying whose it is. The menu and the footer have no Software group, and WattPlane is never under Solutions for or in the footer's Solutions column.
- WattPlane is named only in the places section 1 lists. Nothing the site writes says how it is sold, priced or tested, calls it early, new, beta or mature, or names its license. The docs pages' own words are WattPlane's and are not checked against these rules.
- /wattplane, /wattplane/docs and every page of wattplane-docs.map.json answer 200 and are in the sitemap. /wattplane links to the repository, and its title tag says open-source.
- The energy-sites page names kinds of site but no customer and no homes, gives no number of hours for the free assessment, and its day drawing shows no figures.
- No page marks a layer, a stage or a card with a number (01, 02, 03). Each layer and stage carries its icon and color from src/components/ui/marks.js; the four points of /wattplane and the groups of the docs home carry theirs from their own files. /networking keeps its 1, 2, 3, which key its traffic table to its drawing.
- Every project in the /open-source layer table is one we deploy.
- Search Console decisions are recorded in section 3.
- The "Still to decide" and "To confirm" points in 4.4, and the gaps in section 9, are settled before the copy they touch changes.
- A copy change on a page lands in this file in the same pull request.

## 9. Known gaps between the rules and the site

List a gap here when one is found, with what to change, and remove it once it is fixed. A decision of the owner's that stands against a rule is listed too, with what to leave as it is.

- **Trailing-slash twins of the retired URLs.** Vercel applies `trailingSlash: false` before `redirects`. So /demo/ and every other twin in section 3 first gets a 308 to the address without the slash, then the 301. Visitors and crawlers still land on the right page, in two hops. But the twin entries in vercel.json never fire, and scripts/seo-check.sh fails those rows. Production showed the same on 23 Dec 2026. To change: let the script accept a 308 to the slashless address followed by the 301, and reword section 3 to match.
- **The energy-sites share image shows the earlier headline.** static/img/og-energy-sites.png reads "GPU pods at energy sites, run as one fleet." Since 25 Dec 2026 the page's H1 starts with "Your", and the card's line "We start once the pods are in place." sits over the stages, not under the headline. The card also still numbers the five stages, 01 to 05, which the pages no longer do (26 Dec 2026). The card is still accurate. To change: redraw the card with the new H1 and with the stages' icons in place of the numbers.
- **UK spelling in Not a Data Centre.** The post (blog/gpu-infra/not-a-data-centre-five-places-gpus-run.mdx) writes "centre": in its title, slug and description, its text, the alt text, and two of its pictures (five-places and data-centre-rack, both versions: in the drawn words of both, in five-places' description and in data-centre-rack's title), its card and its PNG share image, the folder and file names under static/img/blog, and its postIndex.js entry. It keeps the words it was written in: the owner chose "centre" for this post on 1 Jan 2027. Leave it as it is. The US-spelling rule still holds for every other page and for new posts; Why We Built WattPlane is the next entry.
- **UK spelling in Why We Built WattPlane.** The post (blog/gpu-infra/why-we-built-wattplane.mdx) writes "centre" in its title ("Outside the Data Centre"), its text and the alt text of its drawing, and its card and PNG share image repeat the title. The drawing itself says "Data center rack". It keeps the words it was written in: the owner chose "centre" for this post on 1 Jan 2027. Leave it as it is, and the drawing's "center" too.
- **Figures in Why We Built WattPlane's result picture.** results.png, the WattPlane console after a replayed day at a simulated site, shows the replay's own figures: 342.0 kWh of GPU energy, 64% of full power, 72% of spare capacity used, 77% of firm work, 6 overshoots. Section 8 allows no figure BaaZ cannot back with its own delivery. The picture is marked Simulation, the post says the days are replayed, and the alt text does not say it is a simulation. The owner chose to keep the picture as it is on 1 Jan 2027. Leave it, and its alt text, as they are. It is an exception to the figures rule in section 8.
- **Figures in the /wattplane result picture.** static/img/wattplane/result.png shows the same replayed day as the post's picture, cut to the console's main panel (4.5). Its banner reads "Limit held" and "The limits let the site draw more than its 40 kW grid connection 6 times. WattPlane lowered them within 2 s.", beside "Busiest day, 8 Oct 2019". Its tiles read 342.0 kWh of GPU energy (64% of full power), 72% of spare capacity used (534 of 736.7 kWh, servers included), 6 overshoots (the longest 2 s) and 77% of firm work (flexible work 50%). Section 8 allows no figure BaaZ cannot back with its own delivery. The cut leaves out the console's side menu, so the picture does not carry the post's Simulation mark; the line beside it says the day is replayed, and the alt text does not. The picture is kept, as in the post: the numbers are the replay's own. Leave it, and its alt text, as they are. It is the other half of the exception to the figures rule in sections 1 and 8.
- **The site stays on Docusaurus 2.4.1.** The docs kit that came with the brief was written for Docusaurus 3.10.2, and its own brief said to stop if the site was on Docusaurus 2. The owner's brief lifted that stop and asked for the choice that changes least. So the site was not upgraded, and the kit was ported to Docusaurus 2.4.1: a second docs plugin; src/theme/DocPage/Layout in place of the kit's DocRoot/Layout, which Docusaurus 2 does not have; the MDX 1 conversions in scripts/fetch-wattplane-docs.mjs; @docusaurus/theme-mermaid 2.4.1, with the cytoscape alias in docusaurus.config.js; and a CommonJS sidebars file (4.6). Leave it. An upgrade to Docusaurus 3 is a change of its own, for the whole site.
- **"The power layer is WattPlane".** The sentence the brief added to the Sets row of /distributed-gpu-compute calls WattPlane "the power layer" of the energy-sites work. It is the owner's sentence. It names the power part of that work; it does not make GPU power control a fourth layer of the services (section 1). The row now ends in a period, where the other rows of those tables mostly do not.
- **The /wattplane title tag carries " \| BaaZ".** The brief gives the page's title as "WattPlane: open-source GPU power management for energy sites". The site adds " \| BaaZ" to every page's title (`titleDelimiter`), so the title tag reads "WattPlane: open-source GPU power management for energy sites \| BaaZ", like every other page's. Leave it.
- **UK spelling in the archive posts.** The archive posts under blog/SAAS/ and blog/kubernetes/ use UK spelling (centralised, organisation, behaviour, utilise, favour, centres and others), including the titles of the three Centralised Control Planes for SaaS posts. To change: US spelling in the text and titles. The URLs keep their slugs.

Fixed on 16 Dec 2026, from the first list: the energy-sites share image is redrawn on the dark design. The FAQ sections are gone from the blog: six FAQSection blocks with their old-service panels, and one plain FAQ heading turned into a normal section. The sentences in post bodies that pitched the old services now point at the current pages. The archive end block has the current line. /contact uses the site's sentence case, the current two kinds of compute and an H2. The /services layer links land on an element without JavaScript. The case study's leftover latency sentence is gone. The networking posts that were edited now use US spelling and no exclamation marks. scripts/build-check.sh now fails on FAQPage markup or an FAQ heading, on the 17 Nov "designs GPU data centers" line, and on a missing /services layer anchor.
