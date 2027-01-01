/**
 * Sends one Google Analytics event when a visitor clicks a call button.
 * It never prevents or delays the click. src/theme/Root.js makes sure
 * window.gtag exists.
 */
export default function trackCtaClick(label) {
    if (typeof window === "undefined" || typeof window.gtag !== "function") return
    window.gtag("event", "cta_click", { cta_label: label, page_path: window.location.pathname })
}
