import React from "react"
import Layout from "@theme/Layout"
import { Navbar } from "@site/src/components/Layout"
import styles from "./styles.module.css"

// Newest first. For a merged pull request the month is the month of the
// merge; for an open one, the month it was opened. Status as on GitHub,
// December 2026. A new pull request is added as Open and changes to Merged
// when it lands; one closed without a merge is not listed.
const PULLS = [
    { project: "dsx-ai-factory/run-ai", n: 6638, title: "Negative gpu.deserved rejected when node pool quota is disabled", status: "Open", month: "Dec 2026" },
    { project: "dsx-ai-factory/run-ai", n: 6620, title: "Cluster-scope requirement named in the 403 message for scheduling resets", status: "Open", month: "Dec 2026" },
    { project: "dsx-ai-factory/run-ai", n: 6492, title: "Frontend listens on IPv6 only where the host supports it", status: "Open", month: "Dec 2026" },
    { project: "dsx-ai-factory/run-ai", n: 6357, title: "DRA GPU components recognized in the node readiness check", status: "Open", month: "Dec 2026" },
    { project: "Mellanox/network-operator", n: 3770, title: "Unit tests across the state package", status: "Merged", month: "Nov 2026" },
    { project: "dsx-ai-factory/run-ai", n: 6090, title: "PVC size rollback to the cluster's requested capacity", status: "Open", month: "Nov 2026" },
    { project: "Mellanox/nic-configuration-operator", n: 598, title: "Port link state in the NicDevice status", status: "Open", month: "Nov 2026" },
    { project: "Mellanox/network-operator", n: 3266, title: "Configurable access mode for NIC firmware storage", status: "Merged", month: "Oct 2026" },
    { project: "Mellanox/network-operator", n: 3147, title: "MTU setting for IPoIB networks", status: "Merged", month: "Oct 2026" },
    { project: "Mellanox/doca-driver-build", n: 299, title: "NFS tools installed on the host for NFS over RDMA", status: "Merged", month: "Sep 2026" },
    { project: "Mellanox/ipoib-cni", n: 132, title: "MTU support", status: "Merged", month: "Jun 2026" },
    { project: "kai-scheduler/KAI-Scheduler", n: 1382, title: "Security contexts for the pods that reserve GPUs", status: "Merged", month: "Apr 2026" },
    { project: "kai-scheduler/KAI-Scheduler", n: 857, title: "Queue validator", status: "Merged", month: "Mar 2026" },
    { project: "Mellanox/network-operator", n: 2070, title: "One global configuration for the NIC cluster policy", status: "Merged", month: "Mar 2026" },
    { project: "Mellanox/network-operator", n: 2035, title: "Pods restart on RDMA, SR-IOV and Multus changes", status: "Merged", month: "Jan 2026" },
]

// The counters count the rows, so they stay right as rows are added or
// change status.
const COUNTERS = [
    { label: "PULL REQUESTS", value: PULLS.length },
    { label: "MERGED", value: PULLS.filter((p) => p.status === "Merged").length },
    { label: "PROJECTS", value: new Set(PULLS.map((p) => p.project)).size },
]

const WATTPLANE = [
    { label: "Reads", value: "Energy systems over SunSpec and vendor register maps" },
    { label: "Sets", value: "Each GPU's power limit, within its own range" },
    { label: "Runs on", value: "Any Linux node; Kubernetes next" },
    { label: "License", value: "Apache-2.0" },
]

export default function OpenSource() {
    return (
        <Layout
            title="Open-Source GPU Infrastructure"
            description="WattPlane, open-source GPU power management for distributed fleets, and the pull requests we send to NVIDIA networking software, KAI Scheduler and run-ai."
        >
            <Navbar />
            <main>
                {/* Opening */}
                <section className={styles.opening}>
                    <div className={`bz-container ${styles.openingInner}`}>
                        <span className="bz-eyebrow bz-eyebrow--accent">Open source</span>
                        <h1 className={`bz-h1 ${styles.title}`}>Open-source GPU infrastructure</h1>
                        <p className={`bz-lead ${styles.lead}`}>We publish what we build for fleets, and send fixes upstream to the tools we run.</p>
                    </div>
                </section>

                {/* WattPlane */}
                <section id="wattplane" className={styles.wattplane}>
                    <div className="bz-container">
                        <div className={styles.card}>
                            <div className={styles.cardText}>
                                <div className={styles.cardHead}>
                                    <h2 className={styles.cardTitle}>WattPlane</h2>
                                    <span className={styles.badge}>IN DEVELOPMENT</span>
                                </div>
                                <p className={styles.cardBody}>GPU power management for distributed fleets. It sits between the energy system and the GPUs, and sets each GPU's power from what the site can supply.</p>
                                <p className={styles.cardNote}>The repository opens when the first version runs end to end.</p>
                            </div>
                            <dl className={styles.facts}>
                                {WATTPLANE.map((f) => (
                                    <div className={styles.fact} key={f.label}>
                                        <dt className={styles.factLabel}>{f.label}</dt>
                                        <dd className={styles.factValue}>{f.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                </section>

                {/* Contributions */}
                <section className={`bz-rule ${styles.contributions}`}>
                    <div className={`bz-container ${styles.contributionsInner}`}>
                        <div className={styles.contribHead}>
                            <div className={styles.contribIntro}>
                                <span className="bz-eyebrow">Contributions</span>
                                <h2 id="contributions-title" className="bz-h2">Pull requests to the tools GPU clusters depend on</h2>
                                <p className={styles.contribText}>NVIDIA's Kubernetes networking software, the KAI Scheduler and run-ai. Each row opens its pull request.</p>
                            </div>
                            <div className={styles.counters}>
                                {COUNTERS.map((c) => (
                                    <p className={styles.counter} key={c.label}>
                                        <span className={styles.counterValue}>{c.value}</span>
                                        <span className={styles.counterLabel}>{c.label}</span>
                                    </p>
                                ))}
                            </div>
                        </div>

                        {/* The table scrolls inside its own box on a phone. Each row
                            is one link, so it is a list of links; the column
                            header row is only visual. */}
                        <div className={styles.tableBox}>
                            <div className={styles.tableInner}>
                                <div className={`${styles.cols} ${styles.tableHead}`} aria-hidden="true">
                                    <span>PROJECT</span>
                                    <span>PULL REQUEST</span>
                                    <span>STATUS</span>
                                </div>
                                <ul className={styles.rows} aria-labelledby="contributions-title">
                                    {PULLS.map((p) => (
                                        <li key={`${p.project}#${p.n}`} className={styles.rowItem}>
                                            <a
                                                className={`${styles.cols} ${styles.row}`}
                                                href={`https://github.com/${p.project}/pull/${p.n}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <span className={styles.project}>{p.project}</span>
                                                <span className={styles.pr}>
                                                    <span className={styles.num}>#{p.n}</span>{" "}{p.title}
                                                </span>
                                                <span className={styles.status}>
                                                    <span className={p.status === "Merged" ? styles.pill : `${styles.pill} ${styles.pillOpen}`}>
                                                        <span className={styles.dot} aria-hidden="true" />
                                                        {p.status}
                                                    </span>
                                                    <span className={styles.month}>{p.month}</span>
                                                </span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <p className={styles.footnote}>Status as on GitHub, December 2026.</p>
                    </div>
                </section>
            </main>
        </Layout>
    )
}
