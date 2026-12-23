import React from "react"
import Layout from "@theme/Layout"
import Link from "@docusaurus/Link"
import Head from "@docusaurus/Head"
import { Navbar } from "@site/src/components/Layout"
import { ArrowIcon, TalkToUs } from "@site/src/components/ui"
import styles from "./styles.module.css"

// The founder. Every other block refers to this one by its @id.
const founderSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://baaz.dev/#founder",
    "name": "Adheip Singh",
    "jobTitle": "Founder and Principal Engineer, GPU Engineering",
    "url": "https://baaz.dev/about",
    "worksFor": { "@id": "https://baaz.dev/#organization" },
    "sameAs": ["https://www.linkedin.com/in/adheipsingh/", "https://github.com/AdheipSingh"],
}

export default function About() {
    return (
        <Layout
            title="About the GPU Infrastructure Engineering Team"
            description="BaaZ is an engineering team for GPU infrastructure: distributed GPU compute at energy sites and GPU clusters in racks, from bare metal to models."
        >
            <Head>
                <script type="application/ld+json">{JSON.stringify(founderSchema)}</script>
            </Head>
            <Navbar />
            <main>
                {/* Opening */}
                <section className={styles.opening}>
                    <div className={`bz-container ${styles.openingInner}`}>
                        <span className="bz-eyebrow bz-eyebrow--accent">About BaaZ</span>
                        <h1 className={`bz-h1 ${styles.title}`}>An engineering team for GPU infrastructure.</h1>
                        <p className={styles.intro}>We run distributed GPU compute at energy sites and GPU clusters in racks, from bare metal to running models, and we write the software that manages their power. Whoever you meet on the first call works on the project.</p>
                        <div className={styles.founder}>
                            <p className={styles.small}>Founded by Adheip Singh, Principal Engineer, GPU Engineering.</p>
                            <Link className="bz-link-arrow" to="/open-source">
                                See our open-source work
                                <ArrowIcon />
                            </Link>
                        </div>
                        <p className={styles.small}>Engineering from India.</p>
                    </div>
                </section>

                {/* Closing */}
                <section className={styles.closing}>
                    <div className="bz-container">
                        <div className={styles.card}>
                            <h2 className={styles.cardTitle}>Talk to the engineers who would build it.</h2>
                            <TalkToUs />
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    )
}
