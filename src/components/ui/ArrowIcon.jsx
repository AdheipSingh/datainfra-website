import React from "react"
import clsx from "clsx"

// The right arrow used on buttons and text links. It carries the bz-arrow
// class, so .bz-btn--primary and .bz-link-arrow move it 3px on hover.
export default function ArrowIcon({ size = 16, className }) {
    return (
        <svg
            className={clsx("bz-arrow", className)}
            aria-hidden="true"
            viewBox="0 0 24 24"
            width={size}
            height={size}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
    )
}
