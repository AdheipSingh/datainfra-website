import React from "react"
import Link from "@docusaurus/Link"
import { TalkToUs } from "@site/src/components/ui"
import { linkCheckOff } from "./Navbar"
import styles from "./Footer.module.css"

const GITHUB_URL = "https://github.com/baazhq"
const LINKEDIN_URL = "https://linkedin.com/company/baazhq"

// The Services links pre-select a layer on the /services diagram.
const COLUMNS = [
    {
        heading: "Services",
        links: [
            { label: "Power and cooling", to: "/services#power-and-cooling" },
            { label: "Racks and GPU systems", to: "/services#racks-and-gpu-systems" },
            { label: "Network and platform", to: "/services#network-and-platform" },
            { label: "Workloads", to: "/services#workloads" },
        ],
    },
    {
        heading: "Solutions",
        links: [
            { label: "GPU compute at energy sites", to: "/distributed-gpu-compute" },
            { label: "Networking for GPU clusters", to: "/networking" },
        ],
    },
    {
        heading: "Software",
        links: [
            { label: "wattplane", to: "/open-source#wattplane" },
            { label: "Open source", to: "/open-source" },
            { label: "GitHub", href: GITHUB_URL },
        ],
    },
    {
        heading: "Company",
        links: [
            { label: "About", to: "/about" },
            { label: "Blog", to: "/blog" },
            { label: "Contact", to: "/contact" },
            { label: "LinkedIn", href: LINKEDIN_URL },
        ],
    },
]

function GitHubIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6 0C6.8 2.8 5.8 3.1 5.8 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
    )
}

function LinkedInIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5zM3 9.5h4v11H3zM10 9.5h3.8v1.6c.6-1 1.9-1.9 3.7-1.9 3.9 0 4.5 2.5 4.5 5.7v5.6h-4v-5c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6v5.1H10z" />
        </svg>
    )
}

function FooterLink({ link }) {
    if (link.href) {
        return (
            <a className={styles.link} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
        )
    }
    return (
        <Link className={styles.link} to={link.to} data-noBrokenLinkCheck={linkCheckOff(link.to)}>{link.label}</Link>
    )
}

export default function Footer() {
    const year = new Date().getFullYear()
    return (
        <footer className={styles.footer}>
            {/* Decorative layers: dot grid, accent glow, top hairline, two rings */}
            <div aria-hidden="true" className={styles.dots} />
            <div aria-hidden="true" className={styles.glow} />
            <div aria-hidden="true" className={styles.hairline} />
            <div aria-hidden="true" className={styles.ringLarge} />
            <div aria-hidden="true" className={styles.ringSmall} />

            <div className={styles.content}>
                <div className={styles.top}>
                    <div className={styles.brand}>
                        <img className={styles.logo} src="/img/logo-white.png" alt="BaaZ" width="109" height="28" />
                        <p className={styles.tagline}>
                            Distributed GPU compute at energy sites: GPU pods, their power, cooling and noise, and the software that runs them.
                        </p>
                        <TalkToUs variant="ghost" small />
                    </div>

                    <nav aria-label="Footer" className={styles.columns}>
                        {COLUMNS.map((col) => (
                            <div key={col.heading} className={styles.column}>
                                <span className={styles.heading}>{col.heading}</span>
                                {col.links.map((l) => <FooterLink key={l.label} link={l} />)}
                            </div>
                        ))}
                    </nav>
                </div>

                <div className={styles.bottom}>
                    <span>© {year} BaaZ</span>
                    <div className={styles.bottomRight}>
                        <span>Engineering from India</span>
                        <a className={styles.icon} href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <GitHubIcon />
                        </a>
                        <a className={styles.icon} href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <LinkedInIcon />
                        </a>
                    </div>
                </div>

                {/* The large wordmark, clipped to 150px */}
                <div aria-hidden="true" className={styles.wordmark}>
                    <img src="/img/logo-white.png" alt="" width="490" height="126" loading="lazy" />
                </div>
            </div>
        </footer>
    )
}
