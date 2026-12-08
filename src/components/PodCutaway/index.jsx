import React, { useEffect, useState } from "react"
import clsx from "clsx"
import styles from "./styles.module.css"

// Below 640px the drawing would be too small to read, so its frame scrolls
// sideways instead (the drawing keeps a 720px minimum width) and a caption
// says so. The same query is in styles.module.css.
const SCROLL_QUERY = "(max-width: 639px)"

// True while the frame scrolls, so it can take keyboard focus and be
// scrolled with the arrow keys. False during server rendering.
function useFrameScrolls() {
    const [scrolls, setScrolls] = useState(false)
    useEffect(() => {
        const query = window.matchMedia(SCROLL_QUERY)
        const update = () => setScrolls(query.matches)
        update()
        if (query.addEventListener) {
            query.addEventListener("change", update)
            return () => query.removeEventListener("change", update)
        }
        query.addListener(update)
        return () => query.removeListener(update)
    }, [])
    return scrolls
}

/**
 * "Inside a pod": a cutaway of one GPU pod, from the power feed to the fans.
 * Ported as drawn in the design; the pattern id pod-hatch must stay unique
 * on the page, so render this once per page.
 */
export default function PodCutaway({ className }) {
    const scrolls = useFrameScrolls()
    return (
        <div className={clsx(styles.figure, className)}>
            <div className={styles.frame} tabIndex={scrolls ? 0 : undefined}>
                <svg role="img" aria-label="Cutaway of a GPU pod: power comes in to a power distribution bar under the GPU racks, a cooling unit sits beside the racks, an acoustic enclosure keeps the noise in, a network switch links the pod out for remote management, and wattplane sets each GPU's power" viewBox="0 0 1136 520" className={styles.svg} fontFamily="Geist, Inter, system-ui, sans-serif">
                    <defs>
                        <pattern id="pod-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                            <rect width="6" height="6" fill="var(--bz-panel)" />
                            <line x1="0" y1="0" x2="0" y2="6" stroke="#2A3240" strokeWidth="2" />
                        </pattern>
                    </defs>
                    <rect x="348" y="110" width="440" height="320" rx="12" fill="url(#pod-hatch)" stroke="#3A4352" />
                    <rect x="364" y="126" width="408" height="288" rx="8" fill="var(--bz-panel)" stroke="#2E3644" />
                    <rect x="384" y="132" width="256" height="10" rx="2" fill="#2E3644" />
                    <rect x="384" y="150" width="52" height="230" rx="3" fill="#121926" stroke="#3A4352" />
                    <rect x="452" y="150" width="52" height="230" rx="3" fill="#121926" stroke="#3A4352" />
                    <rect x="520" y="150" width="52" height="230" rx="3" fill="#121926" stroke="#3A4352" />
                    <rect x="588" y="150" width="52" height="230" rx="3" fill="#121926" stroke="#3A4352" />
                    <g fill="var(--bz-accent)">
                        <rect x="392" y="164" width="36" height="20" rx="2" opacity="0.9" />
                        <rect x="392" y="200" width="36" height="20" rx="2" opacity="0.6" />
                        <rect x="392" y="236" width="36" height="20" rx="2" opacity="0.9" />
                        <rect x="392" y="272" width="36" height="20" rx="2" opacity="0.4" />
                        <rect x="392" y="308" width="36" height="20" rx="2" opacity="0.8" />
                        <rect x="392" y="344" width="36" height="20" rx="2" opacity="0.5" />
                        <rect x="460" y="164" width="36" height="20" rx="2" opacity="0.5" />
                        <rect x="460" y="200" width="36" height="20" rx="2" opacity="0.9" />
                        <rect x="460" y="236" width="36" height="20" rx="2" opacity="0.6" />
                        <rect x="460" y="272" width="36" height="20" rx="2" opacity="0.9" />
                        <rect x="460" y="308" width="36" height="20" rx="2" opacity="0.4" />
                        <rect x="460" y="344" width="36" height="20" rx="2" opacity="0.8" />
                        <rect x="528" y="164" width="36" height="20" rx="2" opacity="0.9" />
                        <rect x="528" y="200" width="36" height="20" rx="2" opacity="0.4" />
                        <rect x="528" y="236" width="36" height="20" rx="2" opacity="0.8" />
                        <rect x="528" y="272" width="36" height="20" rx="2" opacity="0.6" />
                        <rect x="528" y="308" width="36" height="20" rx="2" opacity="0.9" />
                        <rect x="528" y="344" width="36" height="20" rx="2" opacity="0.5" />
                        <rect x="596" y="164" width="36" height="20" rx="2" opacity="0.6" />
                        <rect x="596" y="200" width="36" height="20" rx="2" opacity="0.8" />
                        <rect x="596" y="236" width="36" height="20" rx="2" opacity="0.4" />
                        <rect x="596" y="272" width="36" height="20" rx="2" opacity="0.9" />
                        <rect x="596" y="308" width="36" height="20" rx="2" opacity="0.6" />
                        <rect x="596" y="344" width="36" height="20" rx="2" opacity="0.9" />
                    </g>
                    <rect x="384" y="392" width="256" height="10" rx="2" fill="#4A5466" />
                    <rect x="664" y="150" width="88" height="230" rx="3" fill="#121926" stroke="#3A4352" />
                    <circle cx="708" cy="205" r="22" fill="none" stroke="#5B6575" />
                    <path d="M708 187 Q720 198 708 205 Q696 212 708 223 M690 205 Q701 193 708 205 Q715 217 726 205" fill="none" stroke="#5B6575" />
                    <circle cx="708" cy="265" r="22" fill="none" stroke="#5B6575" />
                    <path d="M708 247 Q720 258 708 265 Q696 272 708 283 M690 265 Q701 253 708 265 Q715 277 726 265" fill="none" stroke="#5B6575" />
                    <circle cx="708" cy="325" r="22" fill="none" stroke="#5B6575" />
                    <path d="M708 307 Q720 318 708 325 Q696 332 708 343 M690 325 Q701 313 708 325 Q715 337 726 325" fill="none" stroke="#5B6575" />
                    <path d="M800 230 q14 40 0 80" fill="none" stroke="#5B6575" strokeWidth="1.5" opacity="0.6" />
                    <path d="M816 218 q22 52 0 104" fill="none" stroke="#5B6575" strokeWidth="1.5" opacity="0.35" />
                    <path d="M832 206 q30 64 0 128" fill="none" stroke="#5B6575" strokeWidth="1.5" opacity="0.15" />
                    <path d="M180 397 H384" stroke="#3A4352" strokeWidth="4" fill="none" />
                    <path d="M180 397 H384" stroke="var(--bz-accent)" strokeWidth="2" strokeDasharray="6 10" fill="none" />
                    <rect x="364" y="40" width="160" height="40" rx="10" fill="var(--bz-accent)" fillOpacity="0.12" stroke="var(--bz-accent)" strokeWidth="1.5" />
                    <text x="444" y="65" textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--bz-ink)">wattplane</text>
                    <path d="M444 80 V150" stroke="var(--bz-accent)" strokeWidth="1.5" strokeDasharray="4 5" fill="none" />
                    <text x="536" y="65" fontSize="12" fill="var(--bz-accent-soft)">sets each GPU's power</text>
                    <path d="M560 132 V96 H870" stroke="#5B6575" strokeWidth="1.5" fill="none" />
                    <g fontSize="13" fill="var(--bz-ink)">
                        <text x="180" y="384">Power in</text>
                        <text x="322" y="265" textAnchor="end">GPU racks</text>
                        <text x="880" y="100">Network and remote management</text>
                        <text x="880" y="184">Cooling</text>
                        <text x="880" y="275">Noise kept in</text>
                        <text x="880" y="404">Acoustic enclosure</text>
                        <text x="512" y="480" textAnchor="middle">Power distribution</text>
                    </g>
                    <path d="M330 261 H384 M752 180 H870 M788 400 H870 M512 402 V462" fill="none" stroke="#3A4352" />
                </svg>
            </div>
            <p className={styles.caption}>Scroll to see the whole path</p>
        </div>
    )
}
