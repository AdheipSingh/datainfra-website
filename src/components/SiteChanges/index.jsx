import React from "react"
import clsx from "clsx"
import styles from "./styles.module.css"

/**
 * The home page's "What changes when GPUs run at an energy site" block: four
 * cards, each a small picture, the change and one line on what we build for
 * it. The pictures use the language of the opening drawing: dark cells, blue
 * bars for GPUs, and one color for what we build, the color of the row of
 * that drawing that answers the change (styles.module.css). They hold no
 * words and no figures.
 */

const STROKE = "#3A4352"
const CELL = "#121926"
const GPU = "var(--bz-accent)"
const TONE = "var(--tone)"
const LINE = { fill: "none", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" }

// The power a site can give over a day, and the GPUs' draw, which stays under
// it. Each bar's top is at least 6 below the curve above it.
const DRAW = [[10.75, 75], [36.25, 66], [61.75, 47], [87.25, 29], [112.75, 29], [138.25, 47], [163.75, 66], [189.25, 75]]
const SUPPLY = "M8 68 C48 68 70 16 110 16 C150 16 172 68 212 68"

const POWER = (
    <>
        <path d={`${SUPPLY} V84 H8 Z`} fill={TONE} opacity="0.08" />
        {DRAW.map(([x, top]) => (
            <rect key={x} x={x} y={top} width="20" height={84 - top} rx="2" fill={GPU} opacity="0.85" />
        ))}
        <path d="M8 84 H212" stroke={STROKE} {...LINE} />
        <path d={SUPPLY} stroke={TONE} {...LINE} strokeWidth="2" />
    </>
)

// A console on the left, a pod far to the right, and a restart sent over the link.
const REMOTE = (
    <>
        <rect x="8.5" y="22.5" width="62" height="42" rx="6" fill={CELL} stroke={STROKE} />
        <path d="M39 65 V74 M26 74 H52" stroke={STROKE} {...LINE} />
        <path d="M21 36 L29 43.5 L21 51 M35 51 H49" stroke={TONE} {...LINE} strokeWidth="2" />
        <path d="M78 43.5 H130" stroke={TONE} {...LINE} strokeWidth="2" strokeDasharray="5 7" />
        <path d="M126 38 L132 43.5 L126 49" stroke={TONE} {...LINE} strokeWidth="2" />
        <rect x="140.5" y="22.5" width="70" height="52" rx="8" fill={CELL} stroke={STROKE} />
        <rect x="152" y="37" width="46" height="7" rx="2" fill={GPU} opacity="0.9" />
        <rect x="152" y="51" width="30" height="7" rx="2" fill={GPU} opacity="0.5" />
        <circle cx="208" cy="24" r="10.5" fill={CELL} stroke={TONE} strokeWidth="1.6" />
        <path d="M212.8 24 A4.8 4.8 0 1 1 208 19.2 M208 16.2 L211.2 19.2 L208 22.2" stroke={TONE} {...LINE} />
    </>
)

// Three pods of different sizes, joined into one fleet.
const FLEET = (
    <>
        <path d="M60 19 L112 48 M72 49 L112 48 M52 78 L112 48 M112 48 H130 M125 43 L130.5 48 L125 53" stroke={TONE} {...LINE} opacity="0.8" />
        <rect x="8.5" y="8.5" width="50" height="22" rx="5" fill={CELL} stroke={STROKE} />
        <rect x="15" y="16.5" width="26" height="6" rx="2" fill={GPU} opacity="0.9" />
        <rect x="8.5" y="37.5" width="62" height="24" rx="5" fill={CELL} stroke={STROKE} />
        <rect x="15" y="46.5" width="40" height="6" rx="2" fill={GPU} opacity="0.6" />
        <rect x="8.5" y="68.5" width="42" height="20" rx="5" fill={CELL} stroke={STROKE} />
        <rect x="15" y="75.5" width="20" height="6" rx="2" fill={GPU} opacity="0.9" />
        <rect x="136.5" y="12.5" width="75" height="71" rx="10" fill="rgba(91, 140, 255, 0.08)" stroke={TONE} strokeOpacity="0.6" />
        <rect x="148" y="25" width="52" height="7" rx="2" fill={GPU} opacity="0.9" />
        <rect x="148" y="44.5" width="38" height="7" rx="2" fill={GPU} opacity="0.6" />
        <rect x="148" y="64" width="52" height="7" rx="2" fill={GPU} opacity="0.9" />
    </>
)

// One pod, and three ways its capacity is sold: dedicated, by use, to a cloud.
const EARN = (
    <>
        <rect x="8.5" y="22.5" width="66" height="52" rx="8" fill={CELL} stroke={STROKE} />
        <rect x="20" y="34" width="42" height="7" rx="2" fill={GPU} opacity="0.9" />
        <rect x="20" y="45.5" width="42" height="7" rx="2" fill={GPU} opacity="0.6" />
        <rect x="20" y="57" width="28" height="7" rx="2" fill={GPU} opacity="0.9" />
        <path d="M80 48.5 H104 M104 18 V79 M104 18 H128 M104 48.5 H128 M104 79 H128" stroke={TONE} {...LINE} opacity="0.8" />
        {[8, 38.5, 69].map((y) => (
            <g key={y}>
                <rect x="132.5" y={y + 0.5} width="79" height="20" rx="10" fill={CELL} stroke={STROKE} />
                <rect x="160" y={y + 8} width="40" height="5" rx="2.5" fill={STROKE} />
            </g>
        ))}
        <rect x="142.5" y="17" width="9" height="7" rx="1.5" fill={TONE} />
        <path d="M144.6 17 V14.9 A2.4 2.4 0 0 1 149.4 14.9 V17" stroke={TONE} {...LINE} strokeWidth="1.4" />
        <path d="M144 44.3 L151.4 48.8 L144 53.3 Z" fill={TONE} />
        <path d="M143.6 82.6 H151.2 A2.6 2.6 0 0 0 151.4 77.4 A3.6 3.6 0 0 0 144.5 76.6 A3 3 0 0 0 143.6 82.6 Z" fill={TONE} />
    </>
)

// The four changes. `build` is what we build for each. `alt` says what the
// picture shows, for someone who cannot see it.
const CHANGES = [
    {
        tone: styles.power,
        picture: POWER,
        alt: "The power a site can give rises and falls over a day. The GPUs' draw stays under it.",
        title: "Power sets the limit",
        build: "No pod draws more than its site can give.",
    },
    {
        tone: styles.remote,
        picture: REMOTE,
        alt: "A restart sent from a console to a GPU pod far away.",
        title: "Nobody is on site",
        build: "Bring-up, checks, restarts and rebuilds all happen remotely.",
    },
    {
        tone: styles.fleet,
        picture: FLEET,
        alt: "Three GPU pods of different sizes, joined into one fleet.",
        title: "Many small sites",
        build: "Every pod on one baseline, joined into one fleet.",
    },
    {
        tone: styles.earn,
        picture: EARN,
        alt: "One GPU pod, with its capacity going out three ways.",
        title: "It has to earn",
        build: "Capacity you can sell as dedicated GPUs, models billed by use, or supply for another cloud.",
    },
]

export default function SiteChanges({ className }) {
    return (
        <div className={clsx(styles.grid, className)}>
            {CHANGES.map((change) => (
                <div key={change.title} className={clsx(styles.card, change.tone)}>
                    <div className={styles.pictureBox}>
                        <svg className={styles.picture} role="img" aria-label={change.alt} viewBox="0 0 220 96" width="220" height="96">
                            {change.picture}
                        </svg>
                    </div>
                    <div className={styles.text}>
                        <h3 className="bz-h3">{change.title}</h3>
                        <p className={styles.build}>{change.build}</p>
                    </div>
                </div>
            ))}
        </div>
    )
}
