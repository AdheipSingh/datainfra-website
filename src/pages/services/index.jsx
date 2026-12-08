import React from "react"
import clsx from "clsx"
import Layout from "@theme/Layout"
import Link from "@docusaurus/Link"
import { PageMetadata } from "@docusaurus/theme-common"
import { Navbar } from "@site/src/components/Layout"
import { ArrowIcon, TalkToUs } from "@site/src/components/ui"
import LayerStack from "@site/src/components/LayerStack"
import styles from "./styles.module.css"

export default function Services() {
    return (
        <Layout
            title="GPU Infrastructure Services, From Power to Workloads"
            description="One team for every layer of a GPU pod: power and cooling, racks and GPU systems, network and Kubernetes, and the workloads that run on top."
        >
            <PageMetadata image="/img/og-default.png" />
            <Navbar />
            <main>
                {/* Opening */}
                <section className={styles.opening}>
                    <div className={clsx("bz-container", styles.openingInner)}>
                        <span className="bz-eyebrow bz-eyebrow--accent">Services</span>
                        <h1 className={clsx("bz-h1 bz-h1--60", styles.title)}>
                            Every layer of a GPU pod, from power to running workloads.
                        </h1>
                        <p className={clsx("bz-lead", styles.lead)}>
                            One team covers all four layers. Bring us in for one of them, or for the whole stack.
                        </p>
                    </div>
                </section>

                {/* The stack, and the four layers */}
                <LayerStack />

                {/* Solution */}
                <section className={styles.solutionSection}>
                    <div className="bz-container">
                        <Link to="/distributed-gpu-compute" className={styles.solution}>
                            <span className={styles.solutionText}>
                                <span className="bz-eyebrow bz-eyebrow--accent">Solution</span>
                                <span className={styles.solutionTitle}>GPU compute at energy sites</span>
                                <span className={styles.solutionLine}>
                                    All four layers, planned for a site where power sets the limit.
                                </span>
                            </span>
                            <span className={styles.solutionMore}>
                                See the solution
                                <ArrowIcon />
                            </span>
                        </Link>
                    </div>
                </section>

                {/* Closing */}
                <section className={styles.closingSection}>
                    <div className="bz-container">
                        <div className={styles.closing}>
                            <div className={styles.closingText}>
                                <h2 className={styles.closingTitle}>Tell us which layer you need.</h2>
                                <p className={styles.closingLine}>Or all four.</p>
                            </div>
                            <TalkToUs />
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    )
}
