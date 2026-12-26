import React, { useEffect, useRef, useState } from "react"
import clsx from "clsx"
import { useLocation } from "@docusaurus/router"
import { LAYER_MARKS } from "@site/src/components/ui"
import { BASE_ART, LAYER_ART, SPINE, POWER_LABEL } from "./StackArt"
import styles from "./styles.module.css"

/**
 * The interactive stack on /services: an isometric GPU cluster drawn as
 * three slabs on a dashed, partner-led base, and the three layer cards below
 * it. Both are controls over one
 * shared state, so hovering or selecting either one moves the other.
 *
 * - active: 0 (nothing pulled out) or 1 to 3. Selecting a layer pulls it
 *   out like a drawer; selecting it again, or "Show all layers", puts it back.
 * - hover: 0 or 1 to 3. Set only by a mouse pointer or keyboard focus, so a
 *   tap on a touch screen never leaves a layer nudged.
 *
 * Deep links: /services#<layer id> opens with that layer out, and the hash
 * follows the selection (history.replaceState, no new history entries).
 * Each layer id is also an anchor at the top of the drawing, so the link
 * lands on the drawing without JavaScript and link checkers find it.
 *
 * A layer is marked by its icon and color (LAYER_MARKS, the same ones the
 * home drawing uses), not by a number. `n` is only the layer's place in the
 * stack, from the bottom up.
 */

export const LAYERS = [
    {
        n: 1,
        id: "bare-metal-and-gpu-systems",
        name: "Bare metal and GPU systems",
        line: "Bring-up, one baseline on every node, tested before go-live",
        anchor: 379.5,
        items: [
            "Remote bring-up through each server's management controller",
            "Firmware, operating system and drivers from one baseline",
            "Burn-in and acceptance tests before go-live",
        ],
    },
    {
        n: 2,
        id: "network-and-platform",
        name: "Network and platform",
        line: "Networking in clusters and between sites, Kubernetes on top",
        anchor: 280.5,
        items: [
            "GPU networking inside clusters and between sites",
            "Kubernetes and GPU scheduling",
            "Remote management and security",
        ],
    },
    {
        n: 3,
        id: "workloads",
        name: "Workloads",
        line: "Training and inference, watched and kept healthy",
        anchor: 181.5,
        items: [
            "Training across nodes, with RDMA and recovery from failures",
            "Inference tuned for latency and cost per token",
            "GPU power matched to the supply",
        ],
    },
]

const SVG_LABEL =
    "A GPU cluster as three stacked layers: bare metal and GPU systems, then network and platform, then training and inference workloads on top, with GPU power control running through all three. Under them, drawn with a dashed outline, a partner-led base: site and cooling"

// The partner-led base sits one layer below layer 1. It is not a control.
const BASE = {
    anchor: 478.5,
    tag: "PARTNER-LED",
    name: "Site and cooling",
    line: "Data center planning, cooling and chilling, site management",
}

// Below 720px the in-drawing labels would be about 5px tall, so they are
// hidden (CSS) and the drawing is framed on the slabs alone.
const PHONE_QUERY = "(max-width: 719px)"
const VIEWBOX_DESKTOP = "0 0 1136 660"
const VIEWBOX_PHONE = "100 24 480 620"
const VIEW_W = 1136
const VIEW_H = 660

const REST_HINT = "Select a layer to pull it out."
const hintFor = (n) => (n ? `${LAYERS[n - 1].name}. Select it again to put it back.` : REST_HINT)

const layerFromHash = (hash) => {
    const id = decodeURIComponent((hash || "").replace(/^#/, ""))
    const layer = LAYERS.find((l) => l.id === id)
    return layer ? layer.n : 0
}

const scrollBehavior = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"

// Keyboard focus only: a mouse click or a tap also focuses a button, and
// that must not count as hovering it.
const isKeyboardFocus = (el) => {
    try {
        return el.matches(":focus-visible")
    } catch (e) {
        return true
    }
}

const pct = (v) => `${(v * 100).toFixed(2)}%`

// The outline of layer n's slab at rest, from its label anchor (the slab's
// top corner sits 115.5 units above it).
const slabOutline = (anchor) => {
    const t = anchor - 115.5
    return `300,${t} 490.5,${t + 110} 490.5,${t + 121} 300,${t + 231} 109.5,${t + 121} 109.5,${t + 110}`
}

// The state table: where each layer sits and how it looks.
function layerState(n, active, hover) {
    const on = active === n
    const hov = hover === n && !on
    const dx = on ? 72 : hov ? 14 : 0
    const dy = active && n < active ? 44 : 0
    const opacity = active && !on ? (hov ? 0.6 : 0.28) : 1
    return { on, hov, dx, dy, opacity }
}

// false during server rendering and the first client render, then the
// live result of the media query.
function useMediaQuery(query) {
    const [matches, setMatches] = useState(false)
    useEffect(() => {
        const mql = window.matchMedia(query)
        const update = () => setMatches(mql.matches)
        update()
        if (mql.addEventListener) {
            mql.addEventListener("change", update)
            return () => mql.removeEventListener("change", update)
        }
        mql.addListener(update)
        return () => mql.removeListener(update)
    }, [query])
    return matches
}

export default function LayerStack() {
    const [active, setActive] = useState(0)
    const [hover, setHover] = useState(0)
    const phone = useMediaQuery(PHONE_QUERY)
    const location = useLocation()
    const frameRef = useRef(null)
    const drawingRef = useRef(null)
    const mounted = useRef(false)
    // The layer a mouse pointer is over (0 for none), whatever has focus.
    const mouseOn = useRef(0)

    const scrollToDiagram = (behavior) => {
        if (frameRef.current) frameRef.current.scrollIntoView({ block: "center", behavior })
    }

    // Deep links: on mount, and on every later navigation to this page (the
    // footer's Services column, the nav's Services link), so the selection
    // always matches the URL. Runs after hydration, so the server-rendered
    // page shows the drawing at rest. history.replaceState in select() does
    // not change the router location, so it does not come through here.
    useEffect(() => {
        const first = !mounted.current
        mounted.current = true
        const n = layerFromHash(location.hash)
        if (first && !n) return
        setActive(n)
        if (n) scrollToDiagram(first ? "auto" : scrollBehavior())
    }, [location.pathname, location.hash, location.key])

    const select = (next) => {
        setActive(next)
        const { pathname, search, hash } = window.location
        const nextHash = next ? `#${LAYERS[next - 1].id}` : ""
        if (hash !== nextHash) window.history.replaceState(window.history.state, "", pathname + search + nextHash)
    }
    const toggle = (n) => select(active === n ? 0 : n)

    // "Show all layers" goes away once nothing is out, which would drop
    // keyboard focus to <body>. Move it first to the card of the layer that
    // was out: the cards stay on the page at every width.
    const showAll = () => {
        const card = active ? document.getElementById(`layer-${LAYERS[active - 1].id}`) : null
        if (card) card.focus({ preventScroll: true })
        select(0)
    }

    const onEnter = (n) => (e) => {
        if (e.pointerType !== "mouse") return
        mouseOn.current = n
        setHover(n)
    }
    const onLeave = (n) => () => {
        if (mouseOn.current === n) mouseOn.current = 0
        setHover((h) => (h === n ? 0 : h))
    }
    const onFocus = (n) => (e) => {
        if (isKeyboardFocus(e.currentTarget)) setHover(n)
    }
    // Blur ends a hover that focus started, never one the mouse still holds.
    // A click on a slab first blurs that layer's focused label button; ending
    // the hover there would slide the slab out from under the click and lose it.
    const onBlur = (n) => () => {
        if (mouseOn.current !== n) setHover((h) => (h === n ? 0 : h))
    }

    // A card click changes nothing visible if the drawing is off screen, so
    // bring it into view when less than half of it is showing.
    const onCardClick = (n) => () => {
        toggle(n)
        const el = drawingRef.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const viewH = window.innerHeight || document.documentElement.clientHeight
        const visible = Math.max(0, Math.min(r.bottom, viewH) - Math.max(r.top, 0))
        if (visible < r.height / 2) scrollToDiagram(scrollBehavior())
    }

    const states = {}
    LAYERS.forEach((l) => {
        states[l.n] = layerState(l.n, active, hover)
    })

    return (
        <>
            {/* The stack */}
            <section className={styles.stackSection}>
                <div className="bz-container">
                    <div ref={frameRef} className={styles.frame}>
                        {LAYERS.map((l) => <span key={l.id} id={l.id} className={styles.anchor} />)}
                        <div ref={drawingRef} className={styles.drawing}>
                            <svg
                                role="img"
                                aria-label={SVG_LABEL}
                                viewBox={phone ? VIEWBOX_PHONE : VIEWBOX_DESKTOP}
                                className={styles.svg}
                                fontFamily="Geist, Inter, system-ui, sans-serif"
                            >
                                {SPINE}
                                {/* Moves down and fades with the layers above it while one is out. */}
                                <g
                                    className={styles.base}
                                    style={{ transform: `translate(0px, ${active ? 44 : 0}px)`, opacity: active ? 0.28 : 1 }}
                                >
                                    {BASE_ART}
                                    <g className={styles.label}>
                                        <line className={styles.leader} x1="500" y1={BASE.anchor} x2="556" y2={BASE.anchor} strokeWidth="1" strokeDasharray="4 4" />
                                        <text x="572" y={BASE.anchor - 16} fontSize="12" letterSpacing="1" fill="var(--bz-quiet)" fontFamily="Geist Mono, ui-monospace, monospace">{BASE.tag}</text>
                                        <text className={styles.name} x="572" y={BASE.anchor + 4} fontSize="18" fontWeight="600">{BASE.name}</text>
                                        <text x="572" y={BASE.anchor + 25} fontSize="13" fill="var(--bz-quiet)">{BASE.line}</text>
                                    </g>
                                </g>
                                {LAYERS.map((l) => {
                                    const s = states[l.n]
                                    const { Icon, tone } = LAYER_MARKS[l.id]
                                    return (
                                        <g
                                            key={l.id}
                                            className={clsx(styles.layer, s.on && styles.layerActive, s.hov && styles.layerHover)}
                                            style={{ transform: `translate(${s.dx}px, ${s.dy}px)`, opacity: s.opacity }}
                                            onClick={() => toggle(l.n)}
                                            onPointerEnter={onEnter(l.n)}
                                            onPointerLeave={onLeave(l.n)}
                                        >
                                            {LAYER_ART[l.n]}
                                            {/* While hovered, an invisible copy of the slab outline
                                                stays where the slab was, so a pointer resting near its
                                                left edge does not lose it as it slides 14px right. */}
                                            {s.hov ? <polygon className={styles.ghost} points={slabOutline(l.anchor)} /> : null}
                                            <g className={styles.label}>
                                                <line className={styles.leader} x1="500" y1={l.anchor} x2="556" y2={l.anchor} strokeWidth="1" />
                                                <Icon size={17} x="572" y={l.anchor - 35} className={clsx(styles.mark, tone)} />
                                                <text className={styles.name} x="572" y={l.anchor + 4} fontSize="18" fontWeight="600">{l.name}</text>
                                                <text x="572" y={l.anchor + 25} fontSize="13" fill="var(--bz-quiet)">{l.line}</text>
                                            </g>
                                        </g>
                                    )
                                })}
                                {POWER_LABEL}
                            </svg>
                            {/* Transparent buttons over each label block, top layer first,
                                moving with their labels. The keyboard path into the drawing. */}
                            {[...LAYERS].reverse().map((l) => {
                                const s = states[l.n]
                                return (
                                    <button
                                        key={l.id}
                                        type="button"
                                        className={clsx(styles.hit, s.hov && styles.hitHover)}
                                        style={{
                                            left: pct((556 + s.dx) / VIEW_W),
                                            top: pct((l.anchor - 36 + s.dy) / VIEW_H),
                                        }}
                                        aria-pressed={s.on}
                                        aria-label={`Pull out the ${l.name} layer`}
                                        aria-controls={`layer-${l.id}`}
                                        onClick={() => toggle(l.n)}
                                        onPointerEnter={onEnter(l.n)}
                                        onPointerLeave={onLeave(l.n)}
                                        onFocus={onFocus(l.n)}
                                        onBlur={onBlur(l.n)}
                                    />
                                )
                            })}
                        </div>
                        <div className={styles.status}>
                            {/* Every possible state is laid out, hidden, in the same
                                grid cell, so the line keeps one height whichever
                                layer is out. */}
                            <div className={styles.statusLeft}>
                                <div className={styles.statusBlock}>
                                    <span className={styles.hint} aria-live="polite">{hintFor(active)}</span>
                                    {active ? (
                                        <button type="button" className={styles.showAll} onClick={showAll}>
                                            Show all layers
                                        </button>
                                    ) : null}
                                </div>
                                {[0, ...LAYERS.map((l) => l.n)].map((n) => (
                                    <div key={n} className={clsx(styles.statusBlock, styles.statusSizer)} aria-hidden="true">
                                        <span className={styles.hint}>{hintFor(n)}</span>
                                        {n ? <span className={styles.showAll}>Show all layers</span> : null}
                                    </div>
                                ))}
                            </div>
                            <span className={styles.where}>IN A RACK OR ACROSS ENERGY SITES</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* The three layers */}
            <section className="bz-section bz-section--72 bz-rule">
                <div className="bz-container">
                    <div className={styles.cards}>
                        {LAYERS.map((l) => {
                            const s = states[l.n]
                            const { Icon, tone } = LAYER_MARKS[l.id]
                            return (
                                <button
                                    key={l.id}
                                    id={`layer-${l.id}`}
                                    type="button"
                                    className={clsx(styles.card, s.on && styles.cardActive, s.hov && styles.cardHover)}
                                    aria-pressed={s.on}
                                    onClick={onCardClick(l.n)}
                                    onPointerEnter={onEnter(l.n)}
                                    onPointerLeave={onLeave(l.n)}
                                    onFocus={onFocus(l.n)}
                                    onBlur={onBlur(l.n)}
                                >
                                    <span className={styles.cardHead}>
                                        <span className={clsx(styles.cardIcon, tone)}><Icon /></span>
                                        <span className={styles.cardName}>{l.name}</span>
                                    </span>
                                    {l.items.map((item) => (
                                        <span key={item} className={styles.cardItem}>{item}</span>
                                    ))}
                                </button>
                            )
                        })}
                    </div>
                </div>
            </section>
        </>
    )
}
