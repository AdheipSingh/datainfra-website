import React from "react"
import Layout from "@theme/Layout"
import { Navbar } from "@site/src/components/Layout"
import { TalkToUs } from "@site/src/components/ui"
import styles from "./styles.module.css"

export default function About() {
    return (
        <Layout
            title="About"
            description="BaaZ is an engineering team for GPU infrastructure. We build distributed GPU compute at energy sites and write the software that manages its power."
        >
            <Navbar />
            <main>
                {/* Opening */}
                <section className={styles.opening}>
                    <div className={`bz-container ${styles.openingInner}`}>
                        <span className="bz-eyebrow bz-eyebrow--accent">About BaaZ</span>
                        <h1 className={`bz-h1 ${styles.title}`}>An engineering team for GPU infrastructure.</h1>
                        <p className={styles.intro}>We build distributed GPU compute at energy sites and write the software that manages its power. Whoever you meet on the first call works on the project.</p>
                        <p className={styles.small}>Engineering from India. Site work through local partners.</p>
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
