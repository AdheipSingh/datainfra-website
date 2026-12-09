import React, { useEffect, useRef, useState } from "react"
import clsx from "clsx"
import styles from "./styles.module.css"

/**
 * The home page drawing: power from the energy system feeds a GPU pod,
 * WattPlane reads the supply and sets each GPU's power, and pods at many
 * sites run as one fleet. Ported from the design as drawn; do not redraw it.
 *
 * Below 640px the drawing would be too small to read, so its frame scrolls
 * sideways (the drawing keeps a 720px minimum width) and a caption says so.
 * While the frame really scrolls, it joins the tab order so a keyboard can
 * scroll it too.
 */
export default function HeroSystem({ className }) {
    const frameRef = useRef(null)
    const [scrolls, setScrolls] = useState(false)

    useEffect(() => {
        const frame = frameRef.current
        if (!frame) return undefined
        const check = () => setScrolls(frame.scrollWidth > frame.clientWidth + 1)
        check()
        if (typeof ResizeObserver === "undefined") {
            window.addEventListener("resize", check)
            return () => window.removeEventListener("resize", check)
        }
        const observer = new ResizeObserver(check)
        observer.observe(frame)
        return () => observer.disconnect()
    }, [])

    return (
        <div className={clsx(styles.system, className)}>
            <div ref={frameRef} className={styles.frame} tabIndex={scrolls ? 0 : undefined}>
                <div className={styles.inner}>
                    <svg role="img" aria-label="Power from the energy system feeds a GPU pod; WattPlane reads the supply and sets each GPU's power; pods at many sites run as one fleet that sells dedicated GPUs, models billed by use, or capacity for a cloud" viewBox="0 0 1136 440" className={styles.svg} fontFamily="Geist, Inter, system-ui, sans-serif">
                        <defs><pattern id="hero-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="var(--bz-panel)" /><line x1="0" y1="0" x2="0" y2="6" stroke="#2A3240" strokeWidth="2" /></pattern></defs>
                        <rect x="40" y="190" width="200" height="140" rx="12" fill="var(--bz-panel)" stroke="#2E3644" />
                        <path d="M146 214 L124 248 H139 L132 276 L157 240 H142 Z" fill="var(--bz-ink)" opacity="0.9" />
                        <text x="140" y="304" textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--bz-ink)">Energy system</text>
                        <text x="140" y="322" textAnchor="middle" fontSize="12" fill="var(--bz-faint)">power to spare, by the hour</text>
                        <path d="M240 260 H420" stroke="#3A4352" strokeWidth="4" fill="none" />
                        <path d="M240 260 H420" stroke="var(--bz-accent)" strokeWidth="2" strokeDasharray="6 10" fill="none" opacity="0.9" />
                        <text x="300" y="286" textAnchor="middle" fontSize="11" letterSpacing="1" fill="var(--bz-faint)" fontFamily="Geist Mono, ui-monospace, monospace">POWER IN</text>
                        <rect x="500" y="40" width="180" height="48" rx="10" fill="var(--bz-accent)" fillOpacity="0.12" stroke="var(--bz-accent)" strokeWidth="1.5" />
                        <text x="590" y="70" textAnchor="middle" fontSize="15" fontWeight="600" fill="var(--bz-ink)">WattPlane</text>
                        <path d="M530 88 V120 H380 V252" stroke="var(--bz-accent)" strokeWidth="1.5" strokeDasharray="4 5" fill="none" />
                        <text x="388" y="112" fontSize="11" fill="var(--bz-accent-soft)">reads the supply</text>
                        <path d="M650 88 V150" stroke="var(--bz-accent)" strokeWidth="1.5" strokeDasharray="4 5" fill="none" />
                        <text x="660" y="124" fontSize="11" fill="var(--bz-accent-soft)">sets each GPU's power</text>
                        <text x="432" y="142" fontSize="11" letterSpacing="1" fill="var(--bz-faint)" fontFamily="Geist Mono, ui-monospace, monospace">GPU POD</text>
                        <rect x="420" y="150" width="340" height="230" rx="10" fill="url(#hero-hatch)" stroke="#3A4352" />
                        <rect x="432" y="162" width="316" height="206" rx="6" fill="var(--bz-panel)" stroke="#2E3644" />
                        <rect x="452" y="180" width="56" height="170" rx="3" fill="#121926" stroke="#3A4352" />
                        <rect x="524" y="180" width="56" height="170" rx="3" fill="#121926" stroke="#3A4352" />
                        <rect x="596" y="180" width="56" height="170" rx="3" fill="#121926" stroke="#3A4352" />
                        <g fill="var(--bz-accent)">
                            <rect x="460" y="192" width="40" height="14" rx="2" opacity="0.9" /><rect x="460" y="214" width="40" height="14" rx="2" opacity="0.6" /><rect x="460" y="236" width="40" height="14" rx="2" opacity="0.9" /><rect x="460" y="258" width="40" height="14" rx="2" opacity="0.45" /><rect x="460" y="280" width="40" height="14" rx="2" opacity="0.9" /><rect x="460" y="302" width="40" height="14" rx="2" opacity="0.6" /><rect x="460" y="324" width="40" height="14" rx="2" opacity="0.3" />
                            <rect x="532" y="192" width="40" height="14" rx="2" opacity="0.6" /><rect x="532" y="214" width="40" height="14" rx="2" opacity="0.9" /><rect x="532" y="236" width="40" height="14" rx="2" opacity="0.45" /><rect x="532" y="258" width="40" height="14" rx="2" opacity="0.9" /><rect x="532" y="280" width="40" height="14" rx="2" opacity="0.6" /><rect x="532" y="302" width="40" height="14" rx="2" opacity="0.9" /><rect x="532" y="324" width="40" height="14" rx="2" opacity="0.45" />
                            <rect x="604" y="192" width="40" height="14" rx="2" opacity="0.9" /><rect x="604" y="214" width="40" height="14" rx="2" opacity="0.45" /><rect x="604" y="236" width="40" height="14" rx="2" opacity="0.6" /><rect x="604" y="258" width="40" height="14" rx="2" opacity="0.9" /><rect x="604" y="280" width="40" height="14" rx="2" opacity="0.3" /><rect x="604" y="302" width="40" height="14" rx="2" opacity="0.6" /><rect x="604" y="324" width="40" height="14" rx="2" opacity="0.9" />
                        </g>
                        <rect x="672" y="180" width="60" height="170" rx="3" fill="#121926" stroke="#3A4352" />
                        <circle cx="702" cy="228" r="20" fill="none" stroke="#5B6575" /><path d="M702 212 Q712 222 702 228 Q692 234 702 244 M686 228 Q696 218 702 228 Q708 238 718 228" fill="none" stroke="#5B6575" />
                        <circle cx="702" cy="296" r="20" fill="none" stroke="#5B6575" /><path d="M702 280 Q712 290 702 296 Q692 302 702 312 M686 296 Q696 286 702 296 Q708 306 718 296" fill="none" stroke="#5B6575" />
                        <path d="M760 265 H840 M840 178 V338 M840 178 H860 M840 258 H860 M840 338 H860" fill="none" stroke="#3A4352" strokeWidth="1.5" />
                        <text x="860" y="140" fontSize="11" letterSpacing="1" fill="var(--bz-faint)" fontFamily="Geist Mono, ui-monospace, monospace">ONE FLEET</text>
                        <rect x="860" y="154" width="100" height="48" rx="6" fill="url(#hero-hatch)" stroke="#3A4352" /><rect x="874" y="168" width="72" height="6" rx="2" fill="var(--bz-accent)" opacity="0.7" /><rect x="874" y="182" width="72" height="6" rx="2" fill="var(--bz-accent)" opacity="0.4" />
                        <rect x="860" y="234" width="100" height="48" rx="6" fill="url(#hero-hatch)" stroke="#3A4352" /><rect x="874" y="248" width="72" height="6" rx="2" fill="var(--bz-accent)" opacity="0.5" /><rect x="874" y="262" width="72" height="6" rx="2" fill="var(--bz-accent)" opacity="0.8" />
                        <rect x="860" y="314" width="100" height="48" rx="6" fill="url(#hero-hatch)" stroke="#3A4352" /><rect x="874" y="328" width="72" height="6" rx="2" fill="var(--bz-accent)" opacity="0.8" /><rect x="874" y="342" width="72" height="6" rx="2" fill="var(--bz-accent)" opacity="0.3" />
                        <path d="M960 258 H982" fill="none" stroke="#3A4352" strokeWidth="1.5" />
                        <text x="990" y="232" fontSize="14" fontWeight="600" fill="var(--bz-ink)">What you sell</text>
                        <text x="990" y="254" fontSize="12" fill="var(--bz-quiet)">Dedicated GPUs</text>
                        <text x="990" y="272" fontSize="12" fill="var(--bz-quiet)">Models billed by use</text>
                        <text x="990" y="290" fontSize="12" fill="var(--bz-quiet)">Capacity for a cloud</text>
                        <line x1="40" y1="396" x2="1096" y2="396" stroke="#1E2532" />
                        <text x="568" y="424" textAnchor="middle" fontSize="12" letterSpacing="1" fill="var(--bz-faint)" fontFamily="Geist Mono, ui-monospace, monospace">ONCE THE PODS ARE IN PLACE · BRING-UP → CONNECT → POWER → PROVE → OPERATE</text>
                    </svg>
                </div>
            </div>
            <p className={styles.hint}>Scroll to see the whole path</p>
        </div>
    )
}
