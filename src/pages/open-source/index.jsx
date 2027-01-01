import React, { useEffect } from "react"
import Layout from "@theme/Layout"
import Head from "@docusaurus/Head"
import Link from "@docusaurus/Link"
import { useHistory, useLocation } from "@docusaurus/router"
import { Navbar } from "@site/src/components/Layout"
import { ArrowIcon } from "@site/src/components/ui"
import styles from "./styles.module.css"

const WATTPLANE_REPO = "https://github.com/baazhq/wattplane"

// Newest first. For a merged pull request the month is the month of the
// merge; for an open one, the month it was opened. Status as on GitHub,
// December 2026. A new pull request is added as Open and changes to Merged
// when it lands; one closed without a merge is not listed.
const PULLS = [
    { project: "dsx-ai-factory/run-ai", n: 6492, title: "Frontend listens on IPv6 only where the host supports it", status: "Merged", month: "Dec 2026" },
    { project: "dsx-ai-factory/run-ai", n: 6638, title: "Negative gpu.deserved rejected when node pool quota is disabled", status: "Open", month: "Dec 2026" },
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

// What we build with, by layer. This is the one place the site lists
// projects (CLAUDE.md). A project's `repo` is its name in PULLS; the
// changes beside it are read from PULLS, so they follow the table below.
// Add a project only if we deploy it.
const STACK = [
    {
        layer: "GPU networking",
        projects: [
            { name: "network-operator", repo: "Mellanox/network-operator" },
            { name: "doca-driver-build", repo: "Mellanox/doca-driver-build" },
            { name: "ipoib-cni", repo: "Mellanox/ipoib-cni" },
        ],
    },
    {
        layer: "Kubernetes and scheduling",
        projects: [
            { name: "Kubernetes" },
            { name: "KAI Scheduler", repo: "kai-scheduler/KAI-Scheduler" },
        ],
    },
    {
        layer: "Workload platform",
        projects: [
            { name: "run-ai", repo: "dsx-ai-factory/run-ai" },
        ],
    },
]

// A project's merged pull requests, oldest first, and how many are open.
function changesOf(repo) {
    const pulls = PULLS.filter((p) => p.project === repo)
    return {
        merged: pulls.filter((p) => p.status === "Merged").sort((a, b) => a.n - b.n),
        open: pulls.filter((p) => p.status === "Open").length,
    }
}

function Changes({ project }) {
    if (!project.repo) return null
    const { merged, open } = changesOf(project.repo)
    if (merged.length > 0) {
        return merged.map((p) => (
            <a
                key={p.n}
                className={styles.change}
                href={`https://github.com/${p.project}/pull/${p.n}`}
                target="_blank"
                rel="noopener noreferrer"
                title={p.title}
                aria-label={`${project.name} pull request ${p.n}: ${p.title}`}
            >
                #{p.n}
            </a>
        ))
    }
    if (open > 0) return <span className={styles.changeNote}>{open} open, listed below</span>
    return null
}

export default function OpenSource() {
    // Old links to /open-source#wattplane, from when WattPlane had a section
    // here, go to its page.
    // The head script handles a page load before anything paints; the
    // effect handles a navigation inside the site.
    const location = useLocation()
    const history = useHistory()
    useEffect(() => {
        if (location.hash === "#wattplane") history.replace("/wattplane")
    }, [location.hash, history])

    return (
        <Layout
            title="Open-Source GPU Infrastructure"
            description="The open-source projects we build GPU infrastructure with, and the pull requests we send upstream: NVIDIA networking software, the KAI Scheduler and run-ai."
        >
            <Head>
                <script>{`if(location.hash==="#wattplane")location.replace("/wattplane")`}</script>
            </Head>
            <Navbar />
            <main>
                {/* Opening */}
                <section className={styles.opening}>
                    <div className={`bz-container ${styles.openingInner}`}>
                        <span className="bz-eyebrow bz-eyebrow--accent">Open source</span>
                        <h1 className={`bz-h1 ${styles.title}`}>Open-source GPU infrastructure</h1>
                        <p className={`bz-lead ${styles.lead}`}>We build GPU infrastructure from open-source projects, write only what is missing, and send fixes upstream.</p>
                    </div>
                </section>

                {/* WattPlane, our own project, before the projects we build with */}
                <section className={styles.own}>
                    <div className="bz-container">
                        <div className={`${styles.contribHead} ${styles.ownBox}`}>
                            <div className={styles.contribIntro}>
                                <h2 className="bz-h3">WattPlane</h2>
                                <p className={styles.contribText}>Our own project: open-source power management for GPUs at energy sites.</p>
                            </div>
                            <div className={styles.ownLinks}>
                                <Link className="bz-link-arrow" to="/wattplane">About WattPlane<ArrowIcon /></Link>
                                <a className="bz-link-arrow" href={WATTPLANE_REPO} target="_blank" rel="noopener noreferrer">GitHub<ArrowIcon /></a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* What we build with */}
                <section className={`bz-rule ${styles.stack}`}>
                    <div className={`bz-container ${styles.contributionsInner}`}>
                        <div className={styles.contribIntro}>
                            <span className="bz-eyebrow">Built with</span>
                            <h2 id="stack-title" className="bz-h2">The open-source projects we build with</h2>
                            <p className={styles.contribText}>Layer by layer, with the merged changes we contributed to each project.</p>
                        </div>

                        {/* One row per layer; the column header row is only
                            visual. On a phone each layer stacks above its
                            projects and the header row is hidden. */}
                        <div className={styles.stackBox}>
                            <div className={`${styles.stackCols} ${styles.tableHead} ${styles.stackHead}`} aria-hidden="true">
                                <span>LAYER</span>
                                <span>PROJECT</span>
                                <span>MERGED CHANGES</span>
                            </div>
                            <ul className={styles.rows} aria-labelledby="stack-title">
                                {STACK.map((group) => (
                                    <li key={group.layer} className={`${styles.stackCols} ${styles.stackRow}`}>
                                        <span className={styles.layer}>{group.layer}</span>
                                        <ul className={styles.stackProjects} aria-label={`${group.layer} projects`}>
                                            {group.projects.map((project) => (
                                                <li key={project.name} className={styles.stackProject}>
                                                    <span className={styles.project}>{project.name}</span>
                                                    <span className={styles.changes}>
                                                        <Changes project={project} />
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <p className={styles.contribText}>
                            Where a layer is missing, we write it.
                        </p>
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
