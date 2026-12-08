import React from "react"
import clsx from "clsx"
import Layout from "@theme/Layout"
import Link from "@docusaurus/Link"
import Head from "@docusaurus/Head"
import { Navbar } from "@site/src/components/Layout"
import { linkCheckOff } from "@site/src/components/Layout/Navbar"
import { ArrowIcon, TalkToUs } from "@site/src/components/ui"
import HeroSystem from "@site/src/components/HeroSystem"
import styles from "./index.module.css"

const TITLE = "Distributed GPU Compute, Built Where the Power Is"
const DESCRIPTION = "BaaZ helps companies with power build distributed GPU compute on their own sites: GPU pods, cooling and noise, the network, and the software to run them."

// The only Organization block on the home page.
const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "BaaZ",
    "url": "https://baaz.dev",
    "logo": "https://baaz.dev/img/logo-square.png",
    "description": DESCRIPTION,
    "founder": {
        "@type": "Person",
        "name": "Adheip Singh",
        "jobTitle": "Founder",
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
        build: "Pods a local crew can install. After that, checks, restarts, rebuilds and security all happen remotely.",
    },
    {
        title: "Many small sites",
        site: "Each has its own power, space, heat and connection.",
        build: "One pod design that repeats. Software that treats every pod as part of the same fleet.",
    },
    {
        title: "It has to earn",
        site: "An idle GPU costs as much as a busy one.",
        build: "Ways to sell the capacity: dedicated GPUs, models billed by use, or supply for a cloud that already has customers.",
    },
]

// The five stages. Each card opens its stage on the solution page.
const STAGES = [
    { n: "01", id: "assess", title: "Assess", body: "Power, heat, space and connection at your site. Then whether the numbers work." },
    { n: "02", id: "design", title: "Design", body: "GPUs, enclosure, cooling, noise and network, drawn once and repeated." },
    { n: "03", id: "build", title: "Build", body: "A pilot pod on site: wired, configured, running." },
    { n: "04", id: "prove", title: "Prove", body: "A full day and night of real workloads, plus failures we cause on purpose." },
    { n: "05", id: "operate", title: "Operate", body: "Your team takes over with our runbooks. Or we stay on." },
]

const WATTPLANE_POINTS = [
    { title: "More from the same power", body: "Fit more GPUs on one connection. Get more output from each kWh." },
    { title: "No work lost to power or heat", body: "GPUs slow down first. If they must stop, they stop cleanly." },
    { title: "Energy you can bill", body: "Measured per job, per tenant and per token." },
    { title: "Early warning on hardware", body: "A GPU that slows down for no visible reason gets flagged before a customer notices." },
]

// The four layers. Each row opens /services with that layer pulled out.
const LAYERS = [
    { n: "01", id: "power-and-cooling", label: "Power and cooling" },
    { n: "02", id: "racks-and-gpu-systems", label: "Racks and GPU systems" },
    { n: "03", id: "network-and-platform", label: "Network and platform" },
    { n: "04", id: "workloads", label: "Workloads, kept running" },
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
                        <span className="bz-eyebrow bz-eyebrow--accent">GPU infrastructure for energy sites</span>
                        <h1 className={clsx("bz-h1 bz-h1--68", styles.title)}>Distributed GPU compute, built where the power is.</h1>
                        <p className={styles.lead}>BaaZ helps companies with power build GPU compute on their own sites: the pods, their cooling and noise, the network, and the software that runs them as one fleet.</p>
                        <div className={styles.actions}>
                            <TalkToUs />
                            <Link className="bz-btn bz-btn--ghost" to="/distributed-gpu-compute">How we work</Link>
                        </div>

                        {/* The system */}
                        <HeroSystem className={styles.system} />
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
                                <h2 className="bz-h2 bz-h2--40">One team, from pod design to a running fleet</h2>
                                <p className={styles.body}>These projects break at the handoffs. One firm designs the pods, another installs them, a third wires the network, and nobody owns the result. We take all of it.</p>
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
                        <p className={styles.note}>
                            <span className={styles.noteDot} aria-hidden="true" />
                            wattplane sits under every stage. It shapes the design, runs the pilot and manages the fleet.
                        </p>
                    </div>
                </section>

                {/* wattplane */}
                <section className="bz-section">
                    <div className={clsx("bz-container", styles.wattplane)}>
                        <div className={styles.wattplaneText}>
                            <span className="bz-eyebrow">Open source · in development</span>
                            <h2 className="bz-h2 bz-h2--40">wattplane</h2>
                            <p className={styles.body}>GPU power management for distributed fleets. Each GPU gets the power its site can spare, adjusted as supply, heat and load change.</p>
                            <div className={styles.reading}>
                                <span className={styles.readingKey}># example reading</span><br />
                                <span className={styles.readingKey}>site</span>{"   spare 2.4 kW · reserve ok"}<br />
                                <span className={styles.readingKey}>node</span>{"   2 GPUs · 61 °C · busy"}<br />
                                <span className={styles.readingSet}>{"set "}</span>{"   900 W per GPU"}
                            </div>
                        </div>
                        <div className={styles.points}>
                            {WATTPLANE_POINTS.map((p) => (
                                <div key={p.title} className={styles.point}>
                                    <h3 className={styles.pointTitle}>{p.title}</h3>
                                    <p className={styles.pointText}>{p.body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Team */}
                <section className="bz-section bz-rule">
                    <div className={clsx("bz-container", styles.team)}>
                        <div className={styles.teamText}>
                            <h2 className="bz-h2 bz-h2--40">The range one project needs</h2>
                            <p className={styles.body}>A pod at an energy site needs all four, working from one plan. Split them across firms and the gaps show up on site.</p>
                            <Link className={clsx("bz-link-arrow", styles.teamLink)} to="/services" data-noBrokenLinkCheck={linkCheckOff("/services")}>See the services<ArrowIcon /></Link>
                        </div>
                        <ul className={styles.layers}>
                            {LAYERS.map((l) => {
                                const to = `/services#${l.id}`
                                return (
                                    <li key={l.id} className={styles.layerItem}>
                                        <Link className={styles.layer} to={to} data-noBrokenLinkCheck={linkCheckOff(to)}>
                                            <span className={styles.layerNum}>{l.n}</span>
                                            {l.label}
                                        </Link>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                </section>

                {/* Closing */}
                <section className={styles.closing}>
                    <div className="bz-container">
                        <div className={styles.closingCard}>
                            <div className={styles.closingText}>
                                <h2 className={styles.closingTitle}>Have a site with power to spare?</h2>
                                <p className={styles.closingLead}>Send us the location and what it supplies. We'll say what it can carry.</p>
                            </div>
                            <TalkToUs />
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    )
}
