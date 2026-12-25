import React from "react"
import clsx from "clsx"
import Layout from "@theme/Layout"
import Link from "@docusaurus/Link"
import Head from "@docusaurus/Head"
import { PageMetadata } from "@docusaurus/theme-common"
import { Navbar } from "@site/src/components/Layout"
import { ArrowIcon, TalkToUs } from "@site/src/components/ui"
import LayerStack from "@site/src/components/LayerStack"
import styles from "./styles.module.css"

const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "GPU infrastructure consulting and services",
    "serviceType": "GPU infrastructure consulting",
    "url": "https://baaz.dev/services",
    "provider": { "@type": "Organization", "@id": "https://baaz.dev/#organization", "name": "BaaZ", "url": "https://baaz.dev" },
    "areaServed": "Worldwide",
}

// Work around the cluster that partners lead.
const PARTNER_LED = [
    { title: "Data center planning", body: "Layout, power and capacity, planned before the hardware arrives." },
    { title: "Cooling and chilling", body: "Air and liquid cooling sized for the density of the GPUs." },
    { title: "Site management", body: "Day-to-day running of the site once it is live." },
]

export default function Services() {
    return (
        <Layout
            title="GPU Infrastructure Consulting, From Bare Metal to Models"
            description="GPU infrastructure consulting and engineering: bare metal and GPU systems, networking and Kubernetes, training and inference. In a data center or at energy sites."
        >
            <PageMetadata image="/img/og-default.png" />
            <Head>
                <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
            </Head>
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
                        <p className={styles.built}>
                            Built with <Link className="bz-link-inline" to="/open-source">open-source software we contribute to</Link>.
                        </p>
                    </div>
                </section>

                {/* The stack, and the three layers */}
                <LayerStack />

                {/* Partner-led: the base under the stack */}
                <section className={styles.partnerSection}>
                    <div className="bz-container">
                        <div className={styles.partnerBox}>
                            <div className={styles.partnerText}>
                                <span className={styles.partnerTag}>Partner-led</span>
                                <h2 className={styles.partnerTitle}>The site around the cluster.</h2>
                                <Link className={clsx("bz-link-arrow", styles.partnerLink)} to="/partners">
                                    See our partners
                                    <ArrowIcon />
                                </Link>
                            </div>
                            <div className={styles.partnerRows}>
                                {PARTNER_LED.map((r) => (
                                    <div key={r.title} className={styles.partnerRow}>
                                        <h3 className={styles.partnerRowTitle}>{r.title}</h3>
                                        <p className={styles.partnerRowText}>{r.body}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Solution */}
                <section className={styles.solutionSection}>
                    <div className="bz-container">
                        <Link to="/distributed-gpu-compute" className={styles.solution}>
                            <span className={styles.solutionText}>
                                <span className="bz-eyebrow bz-eyebrow--accent">Solution</span>
                                <span className={styles.solutionTitle}>GPU compute at energy sites</span>
                                <span className={styles.solutionLine}>
                                    GPU pods at many sites, run as one fleet, with GPU power matched to each site's supply.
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
