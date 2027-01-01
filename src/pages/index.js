import React from "react"
import clsx from "clsx"
import Layout from "@theme/Layout"
import Link from "@docusaurus/Link"
import Head from "@docusaurus/Head"
import { Navbar } from "@site/src/components/Layout"
import { ArrowIcon, TalkToUs, PinIcon, RackIcon, STAGE_MARKS } from "@site/src/components/ui"
import HeroSystem from "@site/src/components/HeroSystem"
import SiteChanges from "@site/src/components/SiteChanges"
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
// The first card is the highlighted one. Each label has an icon, not a number.
const SHAPES = [
    {
        Icon: PinIcon,
        label: "DISTRIBUTED",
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
        Icon: RackIcon,
        label: "RACKS",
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

// The five stages, in order. Each card opens its stage on the solution page.
// A stage is marked by its icon and color (STAGE_MARKS), not by a number.
// The card's title is its link, stretched over the whole card, so a link in
// the body (Power's WattPlane) can sit above it without a link in a link.
const STAGES = [
    { id: "bringup", title: "Bring-up", body: "Every pod brought up remotely from one baseline, so site two matches site one." },
    { id: "connect", title: "Connect", body: "Sites joined into one fleet: network, Kubernetes and remote management." },
    {
        id: "power",
        title: "Power",
        body: (
            <>
                Each GPU's power set to what its site can supply. We do this with{" "}
                <Link className={clsx("bz-link-inline", styles.stageTextLink)} to="/wattplane">WattPlane</Link>, which we built and open-sourced.
            </>
        ),
    },
    { id: "prove", title: "Prove", body: "A full day and night of real workloads, plus failures we cause on purpose." },
    { id: "operate", title: "Operate", body: "Your team takes over with our runbooks. Or we stay on." },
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
                                    <span className={styles.shapeLabel}>
                                        <shape.Icon size={14} />
                                        {shape.label}
                                    </span>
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

                {/* What changes: four picture cards (src/components/SiteChanges) */}
                <section className="bz-section bz-rule">
                    <div className={clsx("bz-container", styles.stack)}>
                        <h2 className={clsx("bz-h2 bz-h2--40", styles.changesTitle)}>What changes when GPUs run at an energy site</h2>
                        <SiteChanges />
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
                            {STAGES.map((s) => {
                                const { Icon, tone } = STAGE_MARKS[s.id]
                                return (
                                    <li key={s.id} className={styles.stageItem}>
                                        <div className={styles.stage}>
                                            <span className={clsx(styles.stageIcon, tone)}><Icon /></span>
                                            <h3 className="bz-h3">
                                                <Link className={styles.stageLink} to={`/distributed-gpu-compute#${s.id}`}>{s.title}</Link>
                                            </h3>
                                            <p className={styles.stageText}>{s.body}</p>
                                        </div>
                                    </li>
                                )
                            })}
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
