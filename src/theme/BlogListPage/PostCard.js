import React from "react"
import clsx from "clsx"
import Link from "@docusaurus/Link"
import styles from "./styles.module.css"

const GPU_TAGS = ["gpu", "distributed-training", "nvlink", "pcie", "power-management"]

// One post card, used by the blog list and the tag pages. The title link
// stretches over the whole card, so the card is one link; the tag links sit
// above it and stay links of their own.
export default function PostCard({ post, featured = false }) {
    const { tags, readingTime, date, description, title, permalink } = post

    const formattedDate = new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        // Post dates are fixed UTC times. Format them in UTC, as the post page
        // does, so a reader west of UTC does not see the day before.
        timeZone: "UTC",
    })

    // Check if this is a GPU-related post
    const isGpuPost = tags.some((t) => GPU_TAGS.includes(t.label.toLowerCase()))

    // Get blog card image from slug-matched SVG
    const slug = permalink.replace(/^\/blog\//, "").replace(/\/$/, "")
    const blogImage = `/img/blog/${slug}.svg`

    return (
        <article className={clsx(styles.card, featured && styles.cardFeatured)}>
            <div className={styles.imageFrame}>
                {isGpuPost && <span className={styles.gpuBadge}>GPU</span>}
                {/* The title below names the post; the image repeats it. */}
                <img
                    src={blogImage}
                    alt=""
                    className={styles.image}
                    width="1200"
                    height="630"
                    decoding="async"
                    loading={featured ? undefined : "lazy"}
                />
            </div>

            <div className={styles.cardBody}>
                <div className={styles.dateInfo}>
                    <span>{formattedDate}</span>
                    <span className={styles.separator} aria-hidden="true">·</span>
                    {/* Rounded up, as the post page's header rounds it. */}
                    <span>{Math.ceil(readingTime)} min read</span>
                </div>

                <h2 className={clsx(styles.cardTitle, featured && styles.cardTitleFeatured)}>
                    <Link to={permalink} className={styles.cardLink}>
                        {title}
                    </Link>
                </h2>

                <p className={styles.cardDescription}>
                    {description.length > 150 ? description.substring(0, 150) + "..." : description}
                </p>

                {tags.length > 0 && (
                    <div className={styles.tagsWrapper}>
                        {tags.slice(0, 3).map((tag) => (
                            <Link key={tag.permalink} to={tag.permalink} className={styles.tag}>
                                {tag.label}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </article>
    )
}
