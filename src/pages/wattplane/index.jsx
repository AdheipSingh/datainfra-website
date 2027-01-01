import React from "react"
import clsx from "clsx"
import Layout from "@theme/Layout"
import Link from "@docusaurus/Link"
import useBaseUrl from "@docusaurus/useBaseUrl"
import { PageMetadata } from "@docusaurus/theme-common"
import ThemedImage from "@theme/ThemedImage"
import { Navbar } from "@site/src/components/Layout"
import { ArrowIcon, BoltIcon, TalkToUs } from "@site/src/components/ui"
import DocsBar from "@site/src/wattplane/DocsBar"
import map from "@site/wattplane-docs.map.json"
import styles from "./styles.module.css"

const DOCS = map.route
const QUICK_START = `${map.route}/quick-start`
const GITHUB = `https://github.com/${map.repo}`

const GitHubIcon = () => (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
)

// The icons of the four points that the site's set (src/components/ui/Icons.jsx)
// has no match for, as drawn in the design. Each takes its color from its tone.
const Stroke = ({ children }) => (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {children}
    </svg>
)
const SunIcon = () => (
    <Stroke>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </Stroke>
)
const ShieldIcon = () => (
    <Stroke>
        <path d="M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
    </Stroke>
)
const PlugIcon = () => (
    <Stroke>
        <path d="M9 2v6M15 2v6" />
        <path d="M6 8h12v3a6 6 0 0 1-12 0V8z" />
        <path d="M12 17v5" />
    </Stroke>
)

// The four points. Each is marked by an icon in its own color, never by a number.
const POINTS = [
    {
        title: "It follows the site",
        text: "The limit moves with the power the site has: solar and a battery, a fixed feed, or a cap from the site's own energy system.",
        Icon: SunIcon,
        tone: "bz-tone--amber",
    },
    {
        title: "Firm work keeps its power",
        text: "Work that must not slow down stays at full power. Flexible work gives way first.",
        Icon: () => <BoltIcon size={22} />,
        tone: "bz-tone--blue",
    },
    {
        title: "A lost link is safe",
        text: "A site that loses its link to WattPlane drops to a safe limit by itself. The other sites carry on.",
        Icon: ShieldIcon,
        tone: "bz-tone--green",
    },
    {
        title: "It fits what you run",
        text: "It takes a cap from your energy management system, and it recommends limits before it sets any.",
        Icon: PlugIcon,
        tone: "bz-tone--violet",
    },
]

export default function WattPlane() {
    const drawing = {
        light: useBaseUrl("/img/wattplane/many-sites-light.svg"),
        dark: useBaseUrl("/img/wattplane/many-sites-dark.svg"),
    }
    return (
        <Layout
            title="WattPlane: open-source GPU power management for energy sites"
            description="WattPlane sets each GPU's power limit so a site's GPUs stay inside the power the site has. Open source, built by BaaZ for GPU compute at energy sites."
        >
            <PageMetadata image="/img/og-wattplane.png" />
            <Navbar />
            <DocsBar overview />
            <main className={styles.page}>
                {/* Opening */}
                <section className={styles.opening}>
                    <div className={clsx("bz-container", styles.openingInner)}>
                        <h1 className={clsx("bz-h1 bz-h1--68", styles.h1)}>More work from every kWh.</h1>
                        <p className={clsx("bz-lead", styles.lead)}>
                            WattPlane sets the power limit of every GPU, so that a site's GPUs stay inside the power the site has at that moment. It is open source, and it is built by BaaZ.
                        </p>
                        <div className={styles.actions}>
                            <Link className="bz-btn bz-btn--primary" to={DOCS}>Read the docs<ArrowIcon /></Link>
                            <a className="bz-btn bz-btn--ghost" href={GITHUB} target="_blank" rel="noopener noreferrer">
                                <GitHubIcon />
                                View on GitHub
                            </a>
                        </div>
                    </div>
                </section>

                {/* One WattPlane, many sites: the drawing */}
                <section className={styles.sites}>
                    <div className={clsx("bz-container", styles.sitesInner)}>
                        <div className={styles.sitesHead}>
                            <h2 id="centralised" className="bz-h2">Centralised power management</h2>
                            <p className={styles.sitesLine}>Your sites are where the power is. WattPlane sets the GPU limit at each of them, from one place.</p>
                        </div>
                        {/* On a phone the drawing keeps 640px and the box scrolls
                            sideways, so it can take keyboard focus. */}
                        <div className={styles.drawingBox} tabIndex={0} role="region" aria-labelledby="centralised">
                            <ThemedImage
                                className={styles.drawing}
                                sources={drawing}
                                alt="One WattPlane, on a management node, linked to three sites: a solar and battery site, a temporary venue under a cap, and a data centre rack on fixed power"
                                width="880"
                                height="508"
                            />
                        </div>
                    </div>
                </section>

                {/* The four points: two by two, one column on a phone */}
                <section className={styles.pointsSection}>
                    <ul className={clsx("bz-container", styles.points)}>
                        {POINTS.map(({ title, text, Icon, tone }) => (
                            <li className={styles.point} key={title}>
                                <span className={clsx(styles.pointIcon, tone)}><Icon /></span>
                                <div className={styles.pointText}>
                                    <h3 className={styles.pointTitle}>{title}</h3>
                                    <p className={styles.pointBody}>{text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* See a day play out: words left, the result right (under them on a phone) */}
                <section className={styles.day}>
                    <div className={clsx("bz-container", styles.dayInner)}>
                        <div className={styles.dayText}>
                            <h2 className="bz-h2">See a day play out</h2>
                            <p className={styles.dayLine}>
                                Replay a recorded day at a solar and battery site or at an EV charging site. At the end you read the result: the energy the GPUs got, how firm work fared, and whether the site went over its limit.
                            </p>
                            <Link className={clsx("bz-btn bz-btn--ghost", styles.dayButton)} to={QUICK_START}>Quick start</Link>
                        </div>
                        <div className={styles.result}>
                            <img
                                className={styles.resultImg}
                                src={useBaseUrl("/img/wattplane/result.png")}
                                alt="The WattPlane console: the result of a day of GPU compute at an EV charging site"
                                width="2144"
                                height="1234"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    </div>
                </section>

                {/* Built by BaaZ */}
                <section className={styles.closing}>
                    <div className="bz-container">
                        <div className={styles.closingCard}>
                            <div className={styles.closingText}>
                                <h2 className={styles.closingTitle}>Built by BaaZ</h2>
                                <p className={styles.closingLine}>We help teams build distributed GPU compute at energy sites. WattPlane is the power part of that work.</p>
                            </div>
                            <div className={styles.closingActions}>
                                <TalkToUs />
                                <span className={styles.postLinkWrap}>
                                    <Link className={clsx("bz-link-inline", styles.postLink)} to="/blog/why-we-built-wattplane">Why we built WattPlane</Link>
                                </span>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    )
}
