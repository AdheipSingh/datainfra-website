import React, { useState, useEffect, useRef, useCallback } from "react"
import clsx from "clsx"
import Link from "@docusaurus/Link"
import { useLocation } from "@docusaurus/router"
import { useIsomorphicLayoutEffect } from "@docusaurus/theme-common"
// By path, not from ui/index: ui/TalkToUs imports BOOKING_URL from this file.
import trackCtaClick from "@site/src/components/ui/trackCtaClick"
import styles from "./styles.module.css"

export const BOOKING_URL = "https://cal.com/baazhq"

// Services, the "Solutions for" menu, the "Open source" menu, then the
// Company menu. "Solutions for" names who each solution is for, and each
// entry carries a note, the line under its label. Energy sites is one
// solution for every kind of energy site: there is no page per kind.
// "Open source" is built the same way: WattPlane, our own open-source
// project, then the projects and pull requests we contribute to upstream.
// WattPlane is never listed under "Solutions for". There is no Software
// menu: BaaZ sells engineering, not software.
const NAV_LINKS = [
    { label: "Services", to: "/services" },
    { label: "Solutions for", children: [
        { label: "Energy sites", note: "Solar and battery, crypto mining, EV charging", to: "/distributed-gpu-compute" },
        { label: "GPU cluster networking", note: "Training, inference and developer traffic, each on its own path", to: "/networking" },
    ]},
    { label: "Open source", children: [
        { label: "WattPlane", note: "GPU power that follows the site", to: "/wattplane" },
        { label: "Projects and pull requests", note: "What we have contributed upstream", to: "/open-source" },
    ]},
    { label: "Company", children: [
        { label: "About", to: "/about" },
        { label: "Partners", to: "/partners" },
        { label: "Blog", to: "/blog" },
    ]},
]

// The menu button: "Talk to us", opens the booking page in a new tab.
// /networking passes its own ("Book a GPU Cluster Audit"), and so does
// /distributed-gpu-compute ("Book a free assessment").
export const DEFAULT_CTA = { label: "Talk to us", href: BOOKING_URL }

const CLOSE_DELAY_MS = 120

function isActive(pathname, to) {
    return pathname === to || pathname.startsWith(to + "/")
}

function MenuIcon({ open }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
    )
}

function ChevronIcon({ className }) {
    return (
        <svg className={className} viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 4.5L6 7.5L9 4.5" />
        </svg>
    )
}

// The menu button. Every click sends a cta_click event, then runs onClick.
function CtaLink({ cta, className, onClick }) {
    const external = /^https?:\/\//.test(cta.href)
    const handleClick = (e) => {
        trackCtaClick(cta.label)
        if (onClick) onClick(e)
    }
    return external ? (
        <a href={cta.href} className={className} target="_blank" rel="noopener noreferrer" onClick={handleClick}>{cta.label}</a>
    ) : (
        <Link to={cta.href} className={className} onClick={handleClick}>{cta.label}</Link>
    )
}

/**
 * A disclosure menu for one group of pages (Solutions for, Open source,
 * Company). A child with a note shows it as a second line under its label.
 * Opens on click or tap, Enter or Space, and on hover with a mouse. Closes
 * on Escape (focus returns to the button), a press outside, focus leaving
 * the menu, choosing an item, and a route change.
 */
function NavMenu({ item, location }) {
    const [open, setOpen] = useState(false)
    const wrapRef = useRef(null)
    const buttonRef = useRef(null)
    const closeTimer = useRef(null)
    // True while the menu is open only because a mouse is over it.
    const openedByHover = useRef(false)

    // On any page in the menu the button is the active item, so it carries
    // aria-current="page" as every other active item does (brief 4.1).
    const active = item.children.some((c) => isActive(location.pathname, c.to))
    const menuId = `nav-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-menu`

    const cancelClose = () => {
        clearTimeout(closeTimer.current)
        closeTimer.current = null
    }
    const close = useCallback(() => {
        cancelClose()
        openedByHover.current = false
        setOpen(false)
    }, [])

    useEffect(() => () => clearTimeout(closeTimer.current), [])
    useEffect(() => { close() }, [location.pathname, location.hash, close])

    useEffect(() => {
        if (!open) return undefined
        const onKey = (e) => {
            if (e.key === "Escape") {
                close()
                buttonRef.current?.focus()
            }
        }
        const onPointerDown = (e) => {
            if (!wrapRef.current?.contains(e.target)) close()
        }
        document.addEventListener("keydown", onKey)
        document.addEventListener("pointerdown", onPointerDown)
        return () => {
            document.removeEventListener("keydown", onKey)
            document.removeEventListener("pointerdown", onPointerDown)
        }
    }, [open, close])

    const onPointerEnter = (e) => {
        if (e.pointerType !== "mouse") return
        cancelClose()
        if (!open) {
            openedByHover.current = true
            setOpen(true)
        }
    }
    const onPointerLeave = (e) => {
        if (e.pointerType !== "mouse" || !openedByHover.current) return
        cancelClose()
        closeTimer.current = setTimeout(close, CLOSE_DELAY_MS)
    }
    const onClick = (e) => {
        cancelClose()
        // A mouse click on a menu that hovering opened keeps it open: the
        // menu then stays until a click outside, Escape or a choice.
        if (open && openedByHover.current && e.detail > 0) {
            openedByHover.current = false
            return
        }
        openedByHover.current = false
        setOpen((v) => !v)
    }
    const onBlur = (e) => {
        if (open && e.relatedTarget && !wrapRef.current?.contains(e.relatedTarget)) close()
    }

    return (
        <div
            ref={wrapRef}
            className={styles.menu}
            onPointerEnter={onPointerEnter}
            onPointerLeave={onPointerLeave}
            onBlur={onBlur}
        >
            <button
                ref={buttonRef}
                type="button"
                className={clsx(styles.link, styles.menuButton, active && styles.active)}
                aria-current={active ? "page" : undefined}
                aria-expanded={open}
                aria-controls={menuId}
                onClick={onClick}
            >
                {item.label}
                <ChevronIcon className={styles.chevron} />
            </button>
            <div id={menuId} className={clsx(styles.panel, open && styles.panelOpen)}>
                {item.children.map((c) => {
                    const current = isActive(location.pathname, c.to)
                    return (
                        <Link
                            key={c.to}
                            to={c.to}
                            className={clsx(styles.panelItem, c.note && styles.panelItemNoted, current && styles.active)}
                            aria-current={current ? "page" : undefined}
                            onClick={close}
                        >
                            {c.note ? (
                                <>
                                    <span className={styles.panelLabel}>{c.label}</span>{" "}
                                    <span className={styles.panelNote}>{c.note}</span>
                                </>
                            ) : c.label}
                        </Link>
                    )
                })}
            </div>
        </div>
    )
}

/**
 * Navbar
 *
 * Props:
 *   - cta?: { label, href }  the menu button; defaults to "Talk to us".
 *     On a phone a short label stays in the top bar; a long one becomes the
 *     first item of the open menu.
 */
export default function Navbar({ cta = DEFAULT_CTA }) {
    const [mobileOpen, setMobileOpen] = useState(false)
    const location = useLocation()
    const ctaFitsBar = cta.label.length <= 14

    // Lock body scroll while the mobile sheet is open.
    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : ""
        return () => { document.body.style.overflow = "" }
    }, [mobileOpen])

    // Close the sheet on Escape, and when the window grows past the phone
    // menu (a tablet turned to landscape), so the page never stays locked.
    // Focus leaving the header closes it too (onHeaderBlur below).
    useEffect(() => {
        if (!mobileOpen) return undefined
        const query = window.matchMedia(`(max-width: ${ctaFitsBar ? 960 : 1080}px)`)
        const onChange = (e) => { if (!e.matches) setMobileOpen(false) }
        const onKey = (e) => { if (e.key === "Escape") setMobileOpen(false) }
        query.addEventListener("change", onChange)
        document.addEventListener("keydown", onKey)
        return () => {
            query.removeEventListener("change", onChange)
            document.removeEventListener("keydown", onKey)
        }
    }, [mobileOpen, ctaFitsBar])

    // custom.css turns on smooth scrolling for in-page anchors. Docusaurus
    // scrolls to the top after a route change, just after this effect runs;
    // keep that jump instant instead of a long animated scroll.
    useIsomorphicLayoutEffect(() => {
        const html = document.documentElement
        html.style.scrollBehavior = "auto"
        // Read it back so the browser applies it before that scroll.
        void getComputedStyle(html).scrollBehavior
        const frame = requestAnimationFrame(() => { html.style.scrollBehavior = "" })
        return () => {
            cancelAnimationFrame(frame)
            html.style.scrollBehavior = ""
        }
    }, [location.pathname])

    const closeSheet = () => setMobileOpen(false)

    // Close the sheet when keyboard focus leaves the header, as the
    // dropdown menus do, so focus never lands on page content the open
    // sheet covers.
    const headerRef = useRef(null)
    const onHeaderBlur = (e) => {
        if (mobileOpen && e.relatedTarget && !headerRef.current?.contains(e.relatedTarget)) setMobileOpen(false)
    }

    return (
        <header ref={headerRef} className={clsx(styles.nav, !ctaFitsBar && styles.navLong)} onBlur={onHeaderBlur}>
            <div className={clsx("bz-container", styles.bar)}>
                <div className={styles.left}>
                    <Link to="/" className={styles.brand} aria-label="BaaZ home">
                        <img src="/img/logo-mark-white.png" alt="" width="59" height="28" />
                    </Link>

                    <nav className={styles.links} aria-label="Primary">
                        {NAV_LINKS.map((l) => {
                            if (l.children) return <NavMenu key={l.label} item={l} location={location} />
                            const current = isActive(location.pathname, l.to)
                            return (
                                <Link
                                    key={l.to}
                                    to={l.to}
                                    className={clsx(styles.link, current && styles.active)}
                                    aria-current={current ? "page" : undefined}
                                >
                                    {l.label}
                                </Link>
                            )
                        })}
                    </nav>
                </div>

                <div className={styles.actions}>
                    <CtaLink cta={cta} className={clsx(styles.cta, !ctaFitsBar && styles.hideMobile)} />
                    <button
                        type="button"
                        className={styles.burger}
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileOpen}
                        onClick={() => setMobileOpen((v) => !v)}
                    >
                        <MenuIcon open={mobileOpen} />
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <nav className={styles.sheet} aria-label="Primary">
                    <div className={clsx("bz-container", styles.sheetInner)}>
                        {!ctaFitsBar && (
                            <CtaLink cta={cta} className={clsx(styles.cta, styles.sheetCta)} onClick={closeSheet} />
                        )}
                        {NAV_LINKS.map((l) => {
                            if (l.children) {
                                return (
                                    <div key={l.label} className={styles.sheetGroup}>
                                        <span className={styles.sheetLabel}>{l.label}</span>
                                        {l.children.map((c) => {
                                            const current = isActive(location.pathname, c.to)
                                            return (
                                                <Link
                                                    key={c.to}
                                                    to={c.to}
                                                    className={clsx(styles.sheetLink, c.note && styles.sheetLinkNoted, current && styles.active)}
                                                    aria-current={current ? "page" : undefined}
                                                    onClick={closeSheet}
                                                >
                                                    {c.note ? (
                                                        <>
                                                            <span>{c.label}</span>{" "}
                                                            <span className={styles.sheetNote}>{c.note}</span>
                                                        </>
                                                    ) : c.label}
                                                </Link>
                                            )
                                        })}
                                    </div>
                                )
                            }
                            const current = isActive(location.pathname, l.to)
                            return (
                                <Link
                                    key={l.to}
                                    to={l.to}
                                    className={clsx(styles.sheetLink, current && styles.active)}
                                    aria-current={current ? "page" : undefined}
                                    onClick={closeSheet}
                                >
                                    {l.label}
                                </Link>
                            )
                        })}
                    </div>
                </nav>
            )}
        </header>
    )
}
