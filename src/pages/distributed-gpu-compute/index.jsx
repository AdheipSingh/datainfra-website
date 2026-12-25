import React from "react"
import clsx from "clsx"
import Layout from "@theme/Layout"
import Head from "@docusaurus/Head"
import Link from "@docusaurus/Link"
import { PageMetadata } from "@docusaurus/theme-common"
import { Navbar } from "@site/src/components/Layout"
import { ArrowIcon, TalkToUs } from "@site/src/components/ui"
import styles from "./styles.module.css"

const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Distributed GPU compute at energy sites",
    "alternateName": "Behind-the-meter GPU compute",
    "url": "https://baaz.dev/distributed-gpu-compute",
    "provider": { "@type": "Organization", "@id": "https://baaz.dev/#organization", "name": "BaaZ", "url": "https://baaz.dev" },
    "areaServed": "Worldwide",
}

// The five stages, in order. The stage rail links to each one by its id.
const STAGES = [
    {
        id: "bringup",
        number: "01",
        name: "Bring-up",
        eyebrow: "01 · BRING-UP",
        title: "Every pod on one baseline, brought up remotely.",
        get: "Each pod brought up and accepted the same way, at every site.",
        rows: [
            ["Discovery", "Servers found through their management controllers"],
            ["Baseline", "Firmware, BIOS, operating system and drivers the same on every node"],
            ["GPU systems", "GPU health, PCIe and NVLink checked; GPUs split or passed through where needed"],
            ["Acceptance", "Burn-in under full load before any workload lands"],
        ],
    },
    {
        id: "connect",
        number: "02",
        name: "Connect",
        eyebrow: "02 · CONNECT",
        title: "Many small sites, one fleet.",
        get: "Every site joined to one fleet you can run from anywhere.",
        rows: [
            ["Network", "Inside each pod and between sites, with each kind of traffic kept apart"],
            ["Kubernetes", "One platform across sites, with GPU scheduling"],
            ["Remote management", "Check, restart or rebuild any pod from anywhere"],
            ["Security", "Access control, and isolation between tenants and sites"],
            ["What you sell", "Dedicated GPUs, models billed by use, or capacity for a cloud"],
        ],
    },
    {
        id: "power",
        number: "03",
        name: "Power",
        eyebrow: "03 · POWER",
        title: "GPU power that follows each site's supply.",
        get: "WattPlane connected to the energy system from the first day of power.",
        link: { label: "See WattPlane", to: "/wattplane" },
        rows: [
            ["Reads", "The energy system: what each site can supply, minute by minute"],
            ["Sets", "Each GPU's power limit, within its own range"],
            ["Protects", "GPUs slow down first. If they must stop, they stop cleanly"],
            ["Measures", "Energy per GPU, per job and per tenant"],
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
            ["Power", "WattPlane keeps each GPU within its site's supply"],
            ["Health", "Heat, errors, power and use across every pod. Failing parts get flagged early."],
            ["Updates", "Pushed to every pod remotely"],
            ["New sites", "Brought up from the same baseline and tested the same way"],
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
                    {stage.link && (
                        <Link className={clsx("bz-link-arrow", styles.stageLink)} to={stage.link.to}>
                            {stage.link.label}
                            <ArrowIcon />
                        </Link>
                    )}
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
            title="Behind-the-Meter GPU Compute at Energy Sites"
            description="Distributed GPU compute at energy sites, behind the meter. Five stages: bring up the pods, join them as one fleet, match GPU power to supply, prove it, run it."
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
                        <h1 className={clsx("bz-h1 bz-h1--60", styles.h1)}>Your GPU pods at energy sites, run as one fleet.</h1>
                        <p className={clsx("bz-lead", styles.lead)}>
                            We start once the pods are in place. Five stages, each ending with something you can check before the next one starts.
                        </p>
                        <p className={styles.built}>
                            Built with <Link className="bz-link-inline" to="/open-source">open-source software we contribute to</Link>.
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
                                <p className={styles.closingNote}>Tell us where it is and what is installed.</p>
                            </div>
                            <TalkToUs />
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    )
}
