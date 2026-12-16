import React from "react"
import Layout from "@theme/Layout"
import { Navbar } from "@site/src/components/Layout"
import { BOOKING_URL } from "@site/src/components/Layout/Navbar"
import { ArrowIcon } from "@site/src/components/ui"
import styles from "./styles.module.css"

// Each partner: what they do, their logo (shown on a light plate, as drawn),
// who leads it, with a link to their LinkedIn profile, and, where we have
// it, their site. A partner without a site has no Visit link.
const PARTNERS = [
    {
        area: "Site management and cooling",
        name: "Factryze",
        logo: { src: "/img/partners/factryze.png", width: 181, height: 26 },
        body: "Data center planning, cooling and chilling, and site management for GPU deployments.",
        lead: { name: "Akash Borate", url: "https://www.linkedin.com/in/akashborate/" },
    },
    {
        area: "Observability",
        name: "Parseable",
        logo: { src: "/img/partners/parseable.png", width: 195, height: 30 },
        body: "Logs, metrics and traces from the whole cluster, in one place.",
        lead: { name: "Nitish Tiwari", url: "https://www.linkedin.com/in/tiwarinitish/" },
        url: "https://www.parseable.com",
    },
]

function ExternalIcon() {
    return (
        <svg className="bz-arrow" aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M9 7h8v8" />
        </svg>
    )
}

export default function Partners() {
    return (
        <Layout
            title="Partners"
            description="The partners BaaZ builds with: site management and cooling, and observability, around GPU clusters we take from bare metal to running models."
        >
            <Navbar />
            <main>
                {/* Opening */}
                <section className={styles.opening}>
                    <div className={`bz-container ${styles.openingInner}`}>
                        <span className="bz-eyebrow bz-eyebrow--accent">Partners</span>
                        <h1 className="bz-h1">The people we build with.</h1>
                        <p className={`bz-lead ${styles.lead}`}>
                            BaaZ takes installed GPUs from bare metal to running models. For the work around that, we bring in partners who do it every day.
                        </p>
                    </div>
                </section>

                {/* The partners */}
                <section className={styles.listSection}>
                    <div className={`bz-container ${styles.list}`}>
                        {PARTNERS.map((p) => (
                            <article key={p.name} className={styles.partner}>
                                <span className={`bz-eyebrow ${styles.area}`}>{p.area}</span>
                                <h2 className={styles.plate}>
                                    <img
                                        src={p.logo.src}
                                        alt={p.name}
                                        width={p.logo.width}
                                        height={p.logo.height}
                                        className={styles.logo}
                                    />
                                </h2>
                                <p className={styles.body}>{p.body}</p>
                                {p.lead ? (
                                    <p className={styles.lead2}>
                                        Led by{" "}
                                        <a
                                            className={styles.leadLink}
                                            href={p.lead.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${p.lead.name} on LinkedIn`}
                                        >
                                            {p.lead.name}
                                        </a>
                                        .
                                    </p>
                                ) : null}
                                {p.url ? (
                                    <a className={`bz-link-arrow ${styles.visit}`} href={p.url} target="_blank" rel="noopener noreferrer">
                                        Visit {p.name}
                                        <ExternalIcon />
                                    </a>
                                ) : null}
                            </article>
                        ))}
                    </div>
                </section>

                {/* Partner with us */}
                <section className={styles.joinSection}>
                    <div className="bz-container">
                        <div className={styles.join}>
                            <div className={styles.joinText}>
                                <h2 className={styles.joinTitle}>Partner with BaaZ</h2>
                                <p className={styles.joinLine}>
                                    We work with companies whose expertise complements ours in building and running GPU compute. To discuss working together, connect with us.
                                </p>
                            </div>
                            <a className="bz-btn bz-btn--primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                                Connect with us
                                <ArrowIcon />
                            </a>
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    )
}
