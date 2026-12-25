import React from "react"
import Layout from "@theme/Layout"
import Link from "@docusaurus/Link"
import { PageMetadata } from "@docusaurus/theme-common"
import { Navbar } from "@site/src/components/Layout"
import { ArrowIcon, TalkToUs } from "@site/src/components/ui"
import styles from "./styles.module.css"

const GAINS = [
    { title: "More GPUs, same power", body: "Held under the site's limit, more GPUs fit the power you already have." },
    { title: "A site that stays up", body: "GPUs slow down before the battery runs out." },
    { title: "Important work first", body: "Serving keeps its power. Work that can wait gives way." },
    { title: "Every kWh accounted for", body: "By GPU, and by the kind of work it ran." },
]

const FITS = [
    { label: "Energy system", body: "Reads the inverter and the battery. It never commands them." },
    { label: "Cluster", body: "Runs on Kubernetes. Workloads run unchanged." },
    { label: "Sites", body: "Solar and battery, a small grid connection, edge pods." },
]

const CONSOLE_ALT =
    "WattPlane console, the result of a simulated three-day run. The site stayed up through all three nights. 0 hours without power, 86.0 kWh to the GPUs, lowest battery charge 20.6%. A chart of GPU power over the three days and a table comparing WattPlane, the best fixed limit and full power."

export default function WattPlane() {
    return (
        <Layout
            title="WattPlane, GPU Power Management"
            description="WattPlane is the power and efficiency layer for GPU fleets. Every GPU gets the power the site can give, as that changes."
        >
            <PageMetadata image="/img/og-wattplane.png" />
            <Navbar />
            <main>
                {/* Opening, then the result screen */}
                <section className={styles.opening}>
                    <div className={`bz-container ${styles.openingInner}`}>
                        <div className={styles.openingText}>
                            <span className="bz-eyebrow bz-eyebrow--accent">WattPlane</span>
                            <h1 className="bz-h1 bz-h1--60">More work from every kWh.</h1>
                            <p className={`bz-lead ${styles.lead}`}>
                                The power and efficiency layer for GPU fleets. Every GPU gets the power the site can give, as that changes.
                            </p>
                            <div>
                                <TalkToUs />
                            </div>
                        </div>
                        <figure className={styles.figure}>
                            <div className={styles.screen}>
                                {/* Below 720px the screen keeps its width and scrolls
                                    sideways inside its frame. */}
                                <div className={styles.scroller} tabIndex={0} role="region" aria-label="WattPlane console">
                                    <div className={styles.shot}>
                                        <img
                                            src="/img/wattplane/console-1440.webp"
                                            srcSet="/img/wattplane/console-1440.webp 1440w, /img/wattplane/console-2880.webp 2880w"
                                            sizes="(max-width: 784px) 720px, (max-width: 1200px) 100vw, 1136px"
                                            width="2880"
                                            height="1692"
                                            alt={CONSOLE_ALT}
                                            className={styles.shotImg}
                                        />
                                        <div className={styles.shotFade} aria-hidden="true" />
                                    </div>
                                </div>
                            </div>
                            <figcaption className={styles.caption}>
                                <p className={styles.captionMain}>
                                    Three days, two with half the sun. No hour without power.
                                </p>
                                <p className={styles.captionSource}>
                                    A simulated site with simulated GPUs. Solar data: AEMO 4-second solar generation, Monash University, Zenodo,{" "}
                                    <a href="https://doi.org/10.5281/zenodo.4656027" target="_blank" rel="noopener noreferrer">doi:10.5281/zenodo.4656027</a>, CC BY 4.0.
                                </p>
                            </figcaption>
                        </figure>
                    </div>
                </section>

                {/* What you get */}
                <section className="bz-section bz-section--72 bz-rule">
                    <div className={`bz-container ${styles.gainsInner}`}>
                        <h2 className="bz-h2">When power is the limit, every kWh counts.</h2>
                        <div className={styles.gains}>
                            {GAINS.map((g) => (
                                <div key={g.title} className={styles.gain}>
                                    <h3 className={styles.gainTitle}>{g.title}</h3>
                                    <p className={styles.gainText}>{g.body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Where it fits */}
                <section className="bz-section bz-section--72 bz-rule">
                    <div className={`bz-container ${styles.fitInner}`}>
                        <div className={styles.fitText}>
                            <h2 className="bz-h2">It fits the site you have.</h2>
                            <p className={styles.fitLine}>Built by BaaZ, and delivered with our work on distributed GPU compute. It is not sold separately.</p>
                            <Link className={`bz-link-arrow ${styles.fitLink}`} to="/distributed-gpu-compute">
                                See the solution
                                <ArrowIcon />
                            </Link>
                        </div>
                        <dl className={styles.fits}>
                            {FITS.map((f) => (
                                <div key={f.label} className={styles.fit}>
                                    <dt className={styles.fitLabel}>{f.label}</dt>
                                    <dd className={styles.fitValue}>{f.body}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </section>

                {/* Closing */}
                <section className={styles.closingSection}>
                    <div className="bz-container">
                        <div className={styles.closing}>
                            <div className={styles.closingText}>
                                <h2 className="bz-h2">See it on your own site's data.</h2>
                                <p className={styles.closingLine}>Send us a day of readings. We replay it with GPUs.</p>
                            </div>
                            <TalkToUs />
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    )
}
