import React from "react"
import clsx from "clsx"
import Layout from "@theme/Layout"
import Link from "@docusaurus/Link"
import Head from "@docusaurus/Head"
import { Navbar } from "@site/src/components/Layout"
import { ArrowIcon, TalkToUs } from "@site/src/components/ui"
import HeroSystem from "@site/src/components/HeroSystem"
import styles from "./index.module.css"

const TITLE = "Distributed GPU Compute at Energy Sites and GPU Clusters"
const DESCRIPTION = "BaaZ does the engineering for distributed GPU compute at energy sites and GPU clusters in racks, on hardware you own, with open-source software."

// The only Organization block on the home page.
const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://baaz.dev/#organization",
    "name": "BaaZ",
    "url": "https://baaz.dev",
    "logo": "https://baaz.dev/img/logo-square.png",
    "description": DESCRIPTION,
    "founder": {
        "@type": "Person",
        "@id": "https://baaz.dev/#founder",
        "name": "Adheip Singh",
        "jobTitle": "Founder and Principal Engineer, GPU Engineering",
        "url": "https://baaz.dev/about",
        "sameAs": [
            "https://www.linkedin.com/in/adheipsingh/",
            "https://github.com/AdheipSingh",
        ],
    },
    "sameAs": [
        "https://www.linkedin.com/company/baazhq",
        "https://github.com/baazhq",
    ],
    "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "sales",
        "url": "https://cal.com/baazhq",
    },
    "areaServed": "Worldwide",
}

// Two shapes: the two kinds of GPU compute BaaZ does the engineering for.
// The first card is the highlighted one.
const SHAPES = [
    {
        label: "01 · DISTRIBUTED",
        title: "Distributed GPU compute at energy sites",
        body: "GPU pods placed where the power is. Many small sites, run as one fleet.",
        points: [
            "Every pod brought up from one baseline",
            "Sites joined into one fleet",
            "GPU power matched to each site's supply",
        ],
        link: { label: "See the solution", to: "/distributed-gpu-compute" },
        highlight: true,
    },
    {
        label: "02 · RACKS",
        title: "GPU clusters",
        body: "In a data center or on premises. Installed racks taken to running training and inference.",
        points: [
            "Bring-up and acceptance tests",
            "GPU networking and Kubernetes",
            "Training, inference and operations",
        ],
        link: { label: "See the services", to: "/services" },
        highlight: false,
    },
]

// What changes: what an energy site is like, and what we build for it.
const CHANGES = [
    {
        title: "Power sets the limit",
        site: "A data center buys power to fit its compute. An energy site works the other way round.",
        build: "A link from the energy system to every GPU. No pod draws more than its site can give.",
    },
    {
        title: "Nobody is on site",
        site: "No one walks over to restart a machine. A site visit is the slowest fix there is.",
        build: "Remote bring-up. After that, checks, restarts, rebuilds and security all happen remotely.",
    },
    {
        title: "Many small sites",
        site: "Each has its own power, space, heat and connection.",
        build: "Every pod on one baseline. Software that treats every pod as part of the same fleet.",
    },
    {
        title: "It has to earn",
        site: "An idle GPU costs as much as a busy one.",
        build: "Ways to sell the capacity: dedicated GPUs, models billed by use, or supply for a cloud that already has customers.",
    },
]

// The five stages. Each card opens its stage on the solution page.
const STAGES = [
    { n: "01", id: "bringup", title: "Bring-up", body: "Every pod brought up remotely from one baseline, so site two matches site one." },
    { n: "02", id: "connect", title: "Connect", body: "Sites joined into one fleet: network, Kubernetes and remote management." },
    { n: "03", id: "power", title: "Power", body: "Each GPU's power set to what its site can supply." },
    { n: "04", id: "prove", title: "Prove", body: "A full day and night of real workloads, plus failures we cause on purpose." },
    { n: "05", id: "operate", title: "Operate", body: "Your team takes over with our runbooks. Or we stay on." },
]

export default function Home() {
    return (
        <Layout title={TITLE} description={DESCRIPTION}>
            <Head>
                <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
            </Head>
            <Navbar />
            <main>
                {/* Opening */}
                <section className={styles.opening}>
                    <div className={styles.grid} aria-hidden="true" />
                    <div className={clsx("bz-container", styles.openingInner)}>
                        <span className="bz-eyebrow bz-eyebrow--accent">GPU infrastructure</span>
                        <h1 className={clsx("bz-h1 bz-h1--68", styles.title)}>We engineer distributed GPU compute at energy sites and GPU clusters in racks.</h1>
                        {/* Who owns what, what BaaZ sells, and how it builds. */}
                        <p className={styles.lead}>
                            You own the sites and the hardware. We do the engineering, from bare metal to running models. We build with open-source software and{" "}
                            <Link className="bz-link-inline" to="/open-source">contribute to it</Link>.
                        </p>
                        <div className={styles.actions}>
                            <TalkToUs />
                            <Link className="bz-btn bz-btn--ghost" to="/services">See the services</Link>
                        </div>

                        {/* The drawing: what you own, what we engineer, what you get.
                            It carries the three layers, so the page has no separate block for them. */}
                        <HeroSystem className={styles.system} />
                    </div>
                </section>

                {/* Two shapes */}
                <section className="bz-section bz-rule">
                    <div className={clsx("bz-container", styles.stack)}>
                        <div className={styles.shapesHead}>
                            <span className="bz-eyebrow">What we build</span>
                            <h2 className="bz-h2 bz-h2--40">GPU compute in two shapes</h2>
                        </div>
                        <div className={styles.shapes}>
                            {SHAPES.map((shape) => (
                                <div key={shape.label} className={clsx(styles.shape, shape.highlight && styles.shapeHighlight)}>
                                    <span className={styles.shapeLabel}>{shape.label}</span>
                                    <h3 className={styles.shapeTitle}>{shape.title}</h3>
                                    <p className={styles.shapeText}>{shape.body}</p>
                                    <ul className={styles.shapePoints}>
                                        {shape.points.map((point) => (
                                            <li key={point} className={styles.shapePoint}>{point}</li>
                                        ))}
                                    </ul>
                                    <Link className={clsx("bz-link-arrow", styles.shapeLink)} to={shape.link.to}>{shape.link.label}<ArrowIcon /></Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* What changes */}
                <section className="bz-section bz-rule">
                    <div className={clsx("bz-container", styles.stack)}>
                        <h2 className={clsx("bz-h2 bz-h2--40", styles.changesTitle)}>What changes when GPUs run at an energy site</h2>
                        <div className={styles.changes}>
                            <div className={clsx("bz-label", styles.changesHead)}>
                                <span>At an energy site</span>
                                <span>What we build</span>
                            </div>
                            {CHANGES.map((row) => (
                                <div key={row.title} className={styles.change}>
                                    <div className={styles.changeSite}>
                                        <h3 className="bz-h3">{row.title}</h3>
                                        <p className={styles.changeSiteText}>{row.site}</p>
                                    </div>
                                    <p className={styles.changeBuild}>{row.build}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Lifecycle */}
                <section className={clsx("bz-section bz-rule", styles.lifecycle)}>
                    <div className={clsx("bz-container", styles.stack)}>
                        <div className={styles.lifecycleHead}>
                            <div className={styles.lifecycleIntro}>
                                <h2 className="bz-h2 bz-h2--40">From installed pods to a running fleet</h2>
                                <p className={styles.body}>We start once the pods are in place, and stay until the fleet earns.</p>
                            </div>
                            <Link className="bz-link-arrow" to="/distributed-gpu-compute">See the solution<ArrowIcon /></Link>
                        </div>
                        <ol className={styles.stages}>
                            {STAGES.map((s) => (
                                <li key={s.id} className={styles.stageItem}>
                                    <Link className={styles.stage} to={`/distributed-gpu-compute#${s.id}`}>
                                        <span className={styles.stageNum}>{s.n}</span>
                                        <h3 className="bz-h3">{s.title}</h3>
                                        <p className={styles.stageText}>{s.body}</p>
                                    </Link>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* Closing */}
                <section className={styles.closing}>
                    <div className="bz-container">
                        <div className={styles.closingCard}>
                            <div className={styles.closingText}>
                                <h2 className={styles.closingTitle}>Have GPUs to bring up, or pods at energy sites?</h2>
                                <p className={styles.closingLead}>Tell us what is installed and where. We'll say how we would run it.</p>
                            </div>
                            <TalkToUs />
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    )
}
