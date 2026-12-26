import React from "react"
import clsx from "clsx"
import Link from "@docusaurus/Link"
import styles from "./styles.module.css"

/**
 * The home page drawing. Three columns, left to right: what the customer
 * owns (GPU pods at energy sites, GPU clusters in racks), what BaaZ
 * engineers (the three layers and GPU power control, each with what is built
 * in it), and what the customer gets (running models).
 *
 * It is built from HTML, so every word is real text; only the small pictures,
 * the icons and the connectors are SVG. From 1140px the columns sit side by
 * side, joined by arrows. Below that they stack top to bottom, so nothing
 * scrolls sideways.
 */

// Height of the three columns on a wide screen, and the centers of the two
// cards on the left: (344 - 16) / 2 = 164 each. styles.module.css uses the
// same 344.
const H = 344
const TOP = 82
const BOTTOM = 262
const MID = H / 2

const STROKE = "#3A4352"
const CELL = "#121926"
const LINE = { fill: "none", stroke: STROKE, strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" }

// The icons of the four rows. Each takes its row's color from the slot it sits in.
const BOLT = (
    <svg aria-hidden="true" viewBox="0 0 14 28" width="10" height="20" fill="currentColor">
        <path d="M10 0 L0 16 H6 L4 28 L14 11 H8 Z" />
    </svg>
)

const CHIP = (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="18" height="18" fill="currentColor">
        <path fillRule="evenodd" d="M5 3.25h6A1.75 1.75 0 0 1 12.75 5v6A1.75 1.75 0 0 1 11 12.75H5A1.75 1.75 0 0 1 3.25 11V5A1.75 1.75 0 0 1 5 3.25ZM6.25 6.25v3.5h3.5v-3.5h-3.5Z" />
        <path d="M5.4 .75h1.3v1.6H5.4zM9.3 .75h1.3v1.6H9.3zM5.4 13.65h1.3v1.6H5.4zM9.3 13.65h1.3v1.6H9.3zM.75 5.4h1.6v1.3H.75zM.75 9.3h1.6v1.3H.75zM13.65 5.4h1.6v1.3h-1.6zM13.65 9.3h1.6v1.3h-1.6z" />
    </svg>
)

const NODES = (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="18" height="18" fill="currentColor">
        <path d="M8 3.6 3.6 12M8 3.6l4.4 8.4M3.6 12.3h8.8" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="8" cy="3.4" r="2.3" />
        <circle cx="3.3" cy="12.3" r="2.3" />
        <circle cx="12.7" cy="12.3" r="2.3" />
    </svg>
)

const PLAY = (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="18" height="18" fill="currentColor">
        <path d="M4.2 2.9c0-.9 1-1.5 1.8-1l7.6 5.1c.7.5.7 1.5 0 2L6 14.1c-.8.5-1.8 0-1.8-1V2.9Z" />
    </svg>
)

// The rows of the middle column, listed from the bottom up. Three are the
// layers of /services, and each opens its layer there. GPU power control is
// not a fourth layer: it runs through all three, so it carries a tag that
// says so, and it opens the power stage of the energy-sites page. Each row
// has its own icon and color (styles.module.css).
const ROWS = [
    {
        icon: BOLT,
        tone: styles.rowPower,
        name: "GPU power control",
        tag: "Through every layer",
        items: ["Link to the energy system", "Limits per GPU", "Energy metering"],
        to: "/distributed-gpu-compute#power",
    },
    {
        icon: CHIP,
        tone: styles.rowSystems,
        name: "Bare metal and GPU systems",
        items: ["Remote bring-up", "Firmware and drivers", "Acceptance tests"],
        to: "/services#bare-metal-and-gpu-systems",
    },
    {
        icon: NODES,
        tone: styles.rowNetwork,
        name: "Network and platform",
        items: ["Primary and secondary networks", "Kubernetes", "GPU scheduling"],
        to: "/services#network-and-platform",
    },
    {
        icon: PLAY,
        tone: styles.rowWorkloads,
        name: "Workloads: training and inference",
        items: ["Training jobs", "Model endpoints", "Developer platforms"],
        to: "/services#workloads",
    },
]

// A power source, a line, three pods on it.
const PODS = (
    <svg className={styles.picture} aria-hidden="true" viewBox="0 0 236 56" width="236" height="56">
        <path d="M44 28 H188" stroke={STROKE} strokeWidth="4" fill="none" />
        <path d="M44 28 H188" stroke="var(--bz-warn)" strokeWidth="2" strokeDasharray="6 10" fill="none" opacity="0.9" />
        <rect x="0.5" y="6.5" width="43" height="43" rx="9" fill={CELL} stroke={STROKE} />
        <path d="M25 14 L15 30 H21 L19 42 L29 25 H23 Z" fill="var(--bz-warn)" />
        {[[72, 0.9, 0.5, 20], [130, 0.6, 0.9, 30], [188, 0.9, 0.45, 14]].map(([x, a, b, w]) => (
            <g key={x}>
                <rect x={x + 0.5} y="8.5" width="47" height="39" rx="6" fill={CELL} stroke={STROKE} />
                <rect x={x + 9} y="19" width="30" height="6" rx="2" fill="var(--bz-accent)" opacity={a} />
                <rect x={x + 9} y="31" width={w} height="6" rx="2" fill="var(--bz-accent)" opacity={b} />
            </g>
        ))}
    </svg>
)

// Five racks in a row.
const RACKS = (
    <svg className={styles.picture} aria-hidden="true" viewBox="0 0 236 56" width="236" height="56">
        {[[0, [0.9, 0.6, 0.9, 0.45]], [49, [0.6, 0.9, 0.45, 0.9]], [98, [0.9, 0.45, 0.6, 0.9]], [147, [0.45, 0.9, 0.9, 0.6]], [196, [0.9, 0.6, 0.45, 0.9]]].map(([x, shades]) => (
            <g key={x}>
                <rect x={x + 0.5} y="0.5" width="39" height="55" rx="3" fill={CELL} stroke={STROKE} />
                {shades.map((shade, i) => (
                    <rect key={i} x={x + 7} y={7 + i * 12} width="26" height="7" rx="2" fill="var(--bz-accent)" opacity={shade} />
                ))}
            </g>
        ))}
    </svg>
)

// An activity trace, for running models.
const TRACE = [10, 18, 14, 26, 20, 32, 24, 16, 28, 34, 22, 30, 18, 26]
const LIVE = (
    <svg className={styles.picture} aria-hidden="true" viewBox="0 0 122 34" width="122" height="34">
        {TRACE.map((v, i) => (
            <rect key={i} x={i * 9} y={34 - v} width="5" height={v} rx="2" fill="var(--bz-accent)" opacity={(0.45 + (0.45 * v) / 34).toFixed(2)} />
        ))}
    </svg>
)

// The stacked layout's connector.
const DOWN = (
    <svg className={styles.down} aria-hidden="true" viewBox="0 0 24 28" width="24" height="28">
        <path d="M12 2 V25 M7 20 L12 25 L17 20" {...LINE} />
    </svg>
)

// A line breaks only between items, and the dot stays with the item before it.
function Items({ items }) {
    return items.map((item, i) => (
        <React.Fragment key={item}>
            <span className={styles.item}>{item}{i < items.length - 1 ? "\u00a0·" : ""}</span>
            {i < items.length - 1 ? " " : null}
        </React.Fragment>
    ))
}

function Row({ icon, tone, name, tag, items, to }) {
    return (
        <li className={styles.rowItem}>
            <Link className={clsx(styles.row, tone)} to={to}>
                <span className={styles.slot}>{icon}</span>
                <span className={styles.rowText}>
                    <span className={styles.rowHead}>
                        <span className={styles.rowName}>{name}</span>
                        {tag && <span className={styles.rowTag}>{tag}</span>}
                    </span>
                    <span className={styles.rowItems}><Items items={items} /></span>
                </span>
            </Link>
        </li>
    )
}

function Card({ picture, name, note }) {
    return (
        <div className={styles.card}>
            {picture}
            <div className={styles.cardText}>
                <p className={styles.cardName}>{name}</p>
                <p className={styles.cardNote}>{note}</p>
            </div>
        </div>
    )
}

export default function HeroSystem({ className }) {
    return (
        <div className={clsx(styles.system, className)}>
            <div className={styles.frame}>
                <div className={styles.columns}>
                    <div className={styles.column}>
                        <p className={styles.label}>You own</p>
                        <div className={styles.own}>
                            <Card picture={PODS} name="GPU pods at energy sites" note="Many small sites, run as one fleet" />
                            <Card picture={RACKS} name="GPU clusters in racks" note="In a data center or on premises" />
                        </div>
                    </div>

                    {/* The two cards join, and an arrow leads to a bracket that spans every row. */}
                    <div className={styles.connector}>
                        <svg className={styles.side} aria-hidden="true" viewBox={`0 0 56 ${H}`} width="56" height={H}>
                            <path d={`M0 ${TOP} H22 V${BOTTOM} H0 M22 ${MID} H43 M37 ${MID - 5} L43 ${MID} L37 ${MID + 5} M55 3 H50 V${H - 3} H55`} {...LINE} />
                        </svg>
                        {DOWN}
                    </div>

                    <div className={styles.column}>
                        <p className={clsx(styles.label, styles.labelOurs)}>We engineer</p>
                        {/* Listed from the power row up; a wide screen shows the stack with the workloads on top. */}
                        <ul className={styles.rows}>
                            {ROWS.map((row) => (
                                <Row key={row.name} {...row} />
                            ))}
                        </ul>
                    </div>

                    <div className={styles.connector}>
                        <svg className={styles.side} aria-hidden="true" viewBox={`0 0 44 ${H}`} width="44" height={H}>
                            <path d={`M1 3 H6 V${H - 3} H1 M13 ${MID} H41 M35 ${MID - 5} L41 ${MID} L35 ${MID + 5}`} {...LINE} />
                        </svg>
                        {DOWN}
                    </div>

                    <div className={styles.column}>
                        <p className={styles.label}>You get</p>
                        <div className={styles.result}>
                            <Card picture={LIVE} name="Running models" note="Yours to use or to sell" />
                        </div>
                    </div>
                </div>

                <p className={styles.foot}>We start once the racks or pods are in place. Bring us in for one layer, or for all three.</p>
            </div>
        </div>
    )
}
