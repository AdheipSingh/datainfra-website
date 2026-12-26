import React from "react"

/**
 * The site's small icons. A layer, a stage or a kind of compute is marked by
 * one of these, never by a number.
 *
 * Each icon takes its color from the text color around it (currentColor) and
 * is hidden from screen readers: the name beside it says what it is. `size`
 * is the height in pixels. Any other prop goes to the <svg>, so an icon can
 * carry a class, or sit inside a drawing with x and y.
 */

// A lightning bolt: energy, and GPU power control. Half as wide as it is tall.
export function BoltIcon({ size = 18, ...rest }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 14 28" width={size / 2} height={size} fill="currentColor" {...rest}>
            <path d="M10 0 L0 16 H6 L4 28 L14 11 H8 Z" />
        </svg>
    )
}

// A chip: bare metal and GPU systems, and bring-up.
export function ChipIcon({ size = 18, ...rest }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 16 16" width={size} height={size} fill="currentColor" {...rest}>
            <path fillRule="evenodd" d="M5 3.25h6A1.75 1.75 0 0 1 12.75 5v6A1.75 1.75 0 0 1 11 12.75H5A1.75 1.75 0 0 1 3.25 11V5A1.75 1.75 0 0 1 5 3.25ZM6.25 6.25v3.5h3.5v-3.5h-3.5Z" />
            <path d="M5.4 .75h1.3v1.6H5.4zM9.3 .75h1.3v1.6H9.3zM5.4 13.65h1.3v1.6H5.4zM9.3 13.65h1.3v1.6H9.3zM.75 5.4h1.6v1.3H.75zM.75 9.3h1.6v1.3H.75zM13.65 5.4h1.6v1.3h-1.6zM13.65 9.3h1.6v1.3h-1.6z" />
        </svg>
    )
}

// Three linked nodes: network and platform, and joining sites into a fleet.
export function NodesIcon({ size = 18, ...rest }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 16 16" width={size} height={size} fill="currentColor" {...rest}>
            <path d="M8 3.6 3.6 12M8 3.6l4.4 8.4M3.6 12.3h8.8" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            <circle cx="8" cy="3.4" r="2.3" />
            <circle cx="3.3" cy="12.3" r="2.3" />
            <circle cx="12.7" cy="12.3" r="2.3" />
        </svg>
    )
}

// A play mark: workloads, running.
export function PlayIcon({ size = 18, ...rest }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 16 16" width={size} height={size} fill="currentColor" {...rest}>
            <path d="M4.2 2.9c0-.9 1-1.5 1.8-1l7.6 5.1c.7.5.7 1.5 0 2L6 14.1c-.8.5-1.8 0-1.8-1V2.9Z" />
        </svg>
    )
}

// A check in a disc: proved.
export function CheckIcon({ size = 18, ...rest }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 16 16" width={size} height={size} fill="currentColor" {...rest}>
            <path fillRule="evenodd" d="M8 .75a7.25 7.25 0 1 0 0 14.5A7.25 7.25 0 0 0 8 .75ZM3.91 8.61 7.09 11.73 12.17 6 10.9 4.87 7.01 9.27 5.09 7.4Z" />
        </svg>
    )
}

// A gear: day-to-day operation.
export function GearIcon({ size = 18, ...rest }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 16 16" width={size} height={size} fill="currentColor" {...rest}>
            <path
                fillRule="evenodd"
                d="M6.61 2.63 6.85.74a7.35 7.35 0 0 1 2.3 0l.24 1.89a5.55 5.55 0 0 1 1.43.59l1.5-1.17a7.35 7.35 0 0 1 1.63 1.63l-1.17 1.5a5.55 5.55 0 0 1 .59 1.43l1.89.24a7.35 7.35 0 0 1 0 2.3l-1.89.24a5.55 5.55 0 0 1-.59 1.43l1.17 1.5a7.35 7.35 0 0 1-1.63 1.63l-1.5-1.17a5.55 5.55 0 0 1-1.43.59l-.24 1.89a7.35 7.35 0 0 1-2.3 0l-.24-1.89a5.55 5.55 0 0 1-1.43-.59l-1.5 1.17a7.35 7.35 0 0 1-1.63-1.63l1.17-1.5a5.55 5.55 0 0 1-.59-1.43L.74 9.15a7.35 7.35 0 0 1 0-2.3l1.89-.24a5.55 5.55 0 0 1 .59-1.43l-1.17-1.5a7.35 7.35 0 0 1 1.63-1.63l1.5 1.17a5.55 5.55 0 0 1 1.43-.59ZM8 5.65a2.35 2.35 0 1 0 0 4.7 2.35 2.35 0 0 0 0-4.7Z"
            />
        </svg>
    )
}

// A map pin: compute placed at sites.
export function PinIcon({ size = 18, ...rest }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 16 16" width={size} height={size} fill="currentColor" {...rest}>
            <path fillRule="evenodd" d="M8 .9a5.2 5.2 0 0 0-5.2 5.2c0 3.6 4.1 8 4.8 8.7a.56.56 0 0 0 .8 0c.7-.7 4.8-5.1 4.8-8.7A5.2 5.2 0 0 0 8 .9Zm0 7.2a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" />
        </svg>
    )
}

// A rack with three shelves: clusters in racks.
export function RackIcon({ size = 18, ...rest }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 16 16" width={size} height={size} fill="currentColor" {...rest}>
            <path
                fillRule="evenodd"
                d="M4.3 1h7.4c1 0 1.8.8 1.8 1.8v10.4c0 1-.8 1.8-1.8 1.8H4.3c-1 0-1.8-.8-1.8-1.8V2.8c0-1 .8-1.8 1.8-1.8Zm.9 2.3h5.6a.5.5 0 0 1 .5.5v1.1a.5.5 0 0 1-.5.5H5.2a.5.5 0 0 1-.5-.5V3.8a.5.5 0 0 1 .5-.5Zm0 3.65h5.6a.5.5 0 0 1 .5.5v1.1a.5.5 0 0 1-.5.5H5.2a.5.5 0 0 1-.5-.5v-1.1a.5.5 0 0 1 .5-.5Zm0 3.65h5.6a.5.5 0 0 1 .5.5v1.1a.5.5 0 0 1-.5.5H5.2a.5.5 0 0 1-.5-.5v-1.1a.5.5 0 0 1 .5-.5Z"
            />
        </svg>
    )
}
