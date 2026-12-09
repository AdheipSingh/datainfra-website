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
            title="GPU Infrastructure Services, From Bare Metal to Models"
            description="Bare metal and GPU systems, GPU networking and Kubernetes, training and inference. In a data center or across energy sites; one layer or all three."
        >
            <PageMetadata image="/img/og-default.png" />
            <Navbar />
            <main>
                {/* Opening */}
                <section className={styles.opening}>
                    <div className={clsx("bz-container", styles.openingInner)}>
                        <span className="bz-eyebrow bz-eyebrow--accent">Services</span>
                        <h1 className={clsx("bz-h1 bz-h1--60", styles.title)}>
                            Every layer of a GPU cluster, from bare metal to running models.
                        </h1>
                        <p className={clsx("bz-lead", styles.lead)}>
                            In a data center or across energy sites. Bring us in for one layer, or for all three.
                        </p>
                    </div>
                </section>

                {/* The stack, and the three layers */}
                <LayerStack />

                {/* Solution */}
                <section className={styles.solutionSection}>
                    <div className="bz-container">
                        <Link to="/distributed-gpu-compute" className={styles.solution}>
                            <span className={styles.solutionText}>
                                <span className="bz-eyebrow bz-eyebrow--accent">Solution</span>
                                <span className={styles.solutionTitle}>GPU compute at energy sites</span>
                                <span className={styles.solutionLine}>
                                    GPU pods at many sites, run as one fleet, with WattPlane managing power.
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
                                <p className={styles.closingLine}>Or all three.</p>
                            </div>
                            <TalkToUs />
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    )
}
