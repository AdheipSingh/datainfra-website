import React from "react"
import clsx from "clsx"
import Layout from "@theme/Layout"
import Head from "@docusaurus/Head"
import { PageMetadata } from "@docusaurus/theme-common"
import { Navbar } from "@site/src/components/Layout"
import { TalkToUs } from "@site/src/components/ui"
import PodCutaway from "@site/src/components/PodCutaway"
import styles from "./styles.module.css"

const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Distributed GPU compute at energy sites",
    "url": "https://baaz.dev/distributed-gpu-compute",
    "provider": { "@type": "Organization", "name": "BaaZ", "url": "https://baaz.dev" },
    "areaServed": "Worldwide",
}

// The five stages, in order. The stage rail links to each one by its id.
const STAGES = [
    {
        id: "assess",
        number: "01",
        name: "Assess",
        eyebrow: "01 · ASSESS",
        title: "Know what your site can carry before anything is bought.",
        get: "An assessment of your site, a go or no-go, and the pod it can support.",
        rows: [
            ["Power", "What your site can spare, hour by hour and across the year"],
            ["Space", "Room for the pod, and for the next one"],
            ["Heat and cooling", "Air temperature through the year, and how the pod stays cool"],
            ["Connection", "The fiber or link out of the site, and what it can carry"],
            ["Security", "How the pod is protected, and who can reach it"],
            ["Business case", "What each site can sell and what it costs, worked from your numbers"],
        ],
    },
    {
        id: "design",
        number: "02",
        name: "Design",
        eyebrow: "02 · DESIGN",
        title: "One pod design, repeated site after site.",
        get: "The pod design, a bill of materials tied to the business case, a site template and the fleet architecture.",
        rows: [
            ["GPUs", "Chosen for output per watt at each site's power"],
            ["Enclosure and power", "Racks, power distribution and protection"],
            ["Cooling", "Air or liquid, sized to the site's climate"],
            ["Noise", "Fans and enclosure kept within what neighbors and local rules allow"],
            ["Network", "Inside the pod and between sites, with each kind of traffic separated"],
            ["Site template", "Everything a site must provide, so site two is a copy of site one"],
            ["The fleet", "Remote management, security, and the software that runs every pod together"],
            ["What you sell", "Dedicated GPUs, models billed by use, or capacity for a cloud"],
        ],
    },
    {
        id: "build",
        number: "03",
        name: "Build",
        eyebrow: "03 · BUILD",
        title: "A working pilot at one site.",
        get: "The whole system running at one site, end to end.",
        rows: [
            ["On site", "Pods placed, powered, cooled and cabled by your suppliers and crews, or by local partners"],
            ["Nodes", "Firmware, operating system and drivers from one baseline"],
            ["Network and Kubernetes", "The cluster up, with training, serving and management traffic kept apart"],
            ["Remote management", "Check, restart or rebuild any pod from anywhere"],
            ["wattplane", "Connected to the energy system from the first day of power"],
        ],
    },
    {
        id: "prove",
        number: "04",
        name: "Prove",
        eyebrow: "04 · PROVE",
        title: "Real workloads and real failures, then the decision to scale.",
        get: "Measured numbers from the pilot. The fleet is judged against them.",
        rows: [
            ["Real workloads", "Output and speed at each power level, on the models you plan to sell"],
            ["Day and night", "How the pod behaves as supply rises and falls"],
            ["Failure tests", "Power down to reserve, readings cut, a GPU pulled, a link dropped"],
            ["Burn-in", "Every node under load for days while we watch heat and errors"],
        ],
    },
    {
        id: "operate",
        number: "05",
        name: "Operate",
        eyebrow: "05 · OPERATE",
        title: "Your team runs the fleet, or we do.",
        get: "A fleet that grows one site at a time.",
        rows: [
            ["Who runs it", "Your team, with our runbooks, code and training, or BaaZ under an agreement"],
            ["Power", "wattplane keeps each GPU within its site's supply"],
            ["Health", "Heat, errors, power and use across every pod. Failing parts get flagged early."],
            ["Updates", "Pushed to every pod remotely"],
            ["New sites", "Built from the template and tested the same way"],
        ],
    },
]

function Stage({ stage, alt }) {
    return (
        <section
            id={stage.id}
            className={clsx("bz-section bz-section--72 bz-rule", styles.stage, alt && styles.stageAlt)}
        >
            <div className={clsx("bz-container", styles.stageInner)}>
                <div className={styles.stageHead}>
                    <span className="bz-eyebrow bz-eyebrow--accent">{stage.eyebrow}</span>
                    <h2 className="bz-h2">{stage.title}</h2>
                    <div className={styles.get}>
                        <span className="bz-label">YOU GET</span>
                        <p className={styles.getText}>{stage.get}</p>
                    </div>
                </div>
                <dl className={styles.rows}>
                    {stage.rows.map(([name, text]) => (
                        <div className={styles.row} key={name}>
                            <dt className={styles.rowName}>{name}</dt>
                            <dd className={styles.rowText}>{text}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}

export default function DistributedGpuCompute() {
    return (
        <Layout
            title="Distributed GPU Compute at Energy Sites"
            description="Distributed GPU compute at energy sites in five stages: assess the site, design one pod, build a pilot, prove it under real load, then run the fleet."
        >
            <PageMetadata image="/img/og-energy-sites.png" />
            <Head>
                <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
            </Head>
            <Navbar />
            <main className={styles.page}>
                {/* Opening */}
                <section className={styles.opening}>
                    <div className={clsx("bz-container", styles.openingInner)}>
                        <span className="bz-eyebrow bz-eyebrow--accent">Solution · Distributed GPU compute at energy sites</span>
                        <h1 className={clsx("bz-h1 bz-h1--60", styles.h1)}>From your site's power to a running GPU fleet.</h1>
                        <p className={clsx("bz-lead", styles.lead)}>
                            Five stages, one team. Each stage ends with a deliverable you can check before the next one starts.
                        </p>
                    </div>
                </section>

                {/* Stage rail */}
                <section className={styles.rail}>
                    <div className={clsx("bz-container", styles.railInner)}>
                        <ol className={styles.railList}>
                            {STAGES.map((s) => (
                                <li className={styles.railItem} key={s.id}>
                                    <a className={styles.railCard} href={`#${s.id}`}>
                                        <span className={styles.railNumber}>{s.number}</span>
                                        <span className={styles.railName}>{s.name}</span>
                                    </a>
                                </li>
                            ))}
                        </ol>
                        <p className={styles.wattplane}>
                            <span className={styles.wattplaneDot} aria-hidden="true" />
                            wattplane runs under every stage.
                        </p>
                    </div>
                </section>

                {/* Inside a pod */}
                <section className={styles.pod}>
                    <div className={clsx("bz-container", styles.podInner)}>
                        <div className={styles.podHead}>
                            <h2 className="bz-h2">Inside a pod</h2>
                            <p className={styles.podNote}>Everything here is in scope, from the power feed to the fans.</p>
                        </div>
                        <PodCutaway />
                    </div>
                </section>

                {/* Stages 1 to 5, alternating backgrounds */}
                {STAGES.map((s, i) => (
                    <Stage stage={s} alt={i % 2 === 1} key={s.id} />
                ))}

                {/* Closing */}
                <section className={styles.closing}>
                    <div className="bz-container">
                        <div className={styles.closingCard}>
                            <div className={styles.closingText}>
                                <h2 className={styles.closingTitle}>Start with one site.</h2>
                                <p className={styles.closingNote}>Tell us where it is and what it supplies.</p>
                            </div>
                            <TalkToUs />
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    )
}
