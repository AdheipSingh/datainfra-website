import React from "react"
import clsx from "clsx"
import { BOOKING_URL } from "@site/src/components/Layout/Navbar"
import ArrowIcon from "./ArrowIcon"
import trackCtaClick from "./trackCtaClick"

const LABEL = "Talk to us"

/**
 * The "Talk to us" button. Opens the booking page in a new tab.
 *
 * Props:
 *   - variant: "primary" (accent, page openings and closings) or "ghost"
 *     (outlined, the footer). Default "primary".
 *   - small: 44px tall, 14px text (the footer). Default 48px, 15px.
 *   - label: the button text. Default "Talk to us"; /distributed-gpu-compute
 *     passes "Book a free assessment". The click event carries this text.
 *   - className: extra classes, for margins or layout.
 */
export default function TalkToUs({ variant = "primary", small = false, label = LABEL, className }) {
    return (
        <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={clsx("bz-btn", `bz-btn--${variant}`, small && "bz-btn--sm", className)}
            onClick={() => trackCtaClick(label)}
        >
            {label}
            <ArrowIcon size={small ? 15 : 16} />
        </a>
    )
}
