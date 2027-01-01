import React from "react"
import clsx from "clsx"
import Layout from "@theme/Layout"
import Link from "@docusaurus/Link"
import { Navbar } from "@site/src/components/Layout"
import RdmaWriteUp from "@site/src/components/RdmaWriteUp"
import styles from "./styles.module.css"

const Chevron = () => (<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>)

// The case study the /networking page links to. Same text and diagrams as
// the original write-up, with every figure removed.
export default function RdmaCaseStudy() {
    return (
        <Layout
            title="RDMA on bare-metal Kubernetes"
            description="How we moved a training cluster from TCP to RoCE with GPUDirect RDMA: NIC and switch selection, Multus dual-network pods, NVIDIA Network Operator, and NCCL GID configuration."
        >
            <Navbar />
            <main>
                <section className={styles.opening}>
                    <div className={clsx("bz-container", styles.openingInner)}>
                        <div className={styles.breadcrumb}>
                            <Link className={styles.crumb} to="/">Home</Link> <Chevron /> <Link className={styles.crumb} to="/networking">Networking</Link> <Chevron /> <span>Case study</span>
                        </div>
                        <span className="bz-eyebrow bz-eyebrow--accent">Case study</span>
                        <h1 className={clsx("bz-h1", styles.title)}>RDMA on bare-metal Kubernetes</h1>
                    </div>
                </section>
                {/* The write-up uses the .site prose styles; styles.body puts its
                    cards, tables and figures on the dark tokens. */}
                <section className={clsx("site", styles.body)}>
                    <div className="bz-container">
                        <RdmaWriteUp />
                    </div>
                </section>
            </main>
        </Layout>
    )
}
