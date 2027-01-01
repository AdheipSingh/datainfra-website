import React from "react"
import Link from "@docusaurus/Link"
import RelatedPosts from "@site/src/components/RelatedPosts"
import { getRelatedPosts, doorOf } from "./postIndex"
import styles from "./styles.module.css"

// The door each blog tag belongs to. Every post carries exactly one of
// networking, energy-sites or archive (scripts/blog-check.mjs). An archive
// post, which belongs to neither service, gets one line and both doors.
const DOORS = {
    "energy-sites": {
        lead: "Planning GPU compute at your energy sites?",
        text: "Tell us about the sites. In one call we will tell you what it would take.",
        label: "Distributed GPU compute",
        to: "/distributed-gpu-compute",
    },
    networking: {
        lead: "The GPU Cluster Audit",
        text: "Two weeks on a cluster you already run. We test each path under load, fix what is safe to fix, and hand you the rest as a plan.",
        label: "Networking",
        to: "/networking#audit",
    },
}

const ARCHIVE = {
    text: "BaaZ now does the engineering for distributed GPU compute at energy sites and GPU clusters in racks, from bare metal to running models.",
    links: [
        { label: "Networking", to: "/networking" },
        { label: "Distributed GPU compute", to: "/distributed-gpu-compute" },
    ],
}

/**
 * ArticleEndBlock
 *
 * Shared end block for all blog posts: a link to the door the post's
 * tag belongs to (both doors for an archive post), and "Related reading"
 * from behind the same door.
 *
 * Props:
 *   - tags?: string[]      (current page tags, for the door and related posts)
 *   - currentUrl?: string  (current page permalink, excluded from related)
 */
export default function ArticleEndBlock({ tags = [], currentUrl = "" }) {
    const related = getRelatedPosts(tags, currentUrl)
    const doorTag = doorOf(tags)
    const door = DOORS[doorTag]

    return (
        <div className={styles.endBlock}>
            {doorTag === "archive" ? (
                <aside className={styles.cta} role="complementary">
                    <p className={styles.text}>{ARCHIVE.text}</p>
                    <p className={styles.doorLine}>
                        {ARCHIVE.links.map((l, i) => (
                            <React.Fragment key={l.to}>
                                {i > 0 && " "}
                                <Link to={l.to} className={`${styles.doorLink} ${styles.doorLinkPair}`}>
                                    {l.label} →
                                </Link>
                            </React.Fragment>
                        ))}
                    </p>
                </aside>
            ) : (
                <aside className={styles.cta} role="complementary">
                    <p className={styles.lead}>{door.lead}</p>
                    <p className={styles.text}>{door.text}</p>
                    <p className={styles.doorLine}>
                        <Link to={door.to} className={styles.doorLink}>
                            {door.label} →
                        </Link>
                    </p>
                </aside>
            )}
            <RelatedPosts title="Related reading" posts={related} />
        </div>
    )
}
