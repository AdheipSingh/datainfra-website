import React from "react"
import clsx from "clsx"
import Link from "@docusaurus/Link"
import { translate } from "@docusaurus/Translate"
import { usePluralForm } from "@docusaurus/theme-common"
import { useBlogPost } from "@docusaurus/theme-common/internal"
import styles from "./styles.module.css"

// Swizzled from @docusaurus/theme-classic 2.4.1 BlogPostItem/Header. On a
// post page: the post's tags as pills, the title (the page's only H1), then
// one line with the date, reading time and author. The same data and
// microdata as the theme's Title, Info and Authors.

// Very simple pluralization: probably good enough for now
function useReadingTimePlural() {
    const { selectMessage } = usePluralForm()
    return (readingTimeFloat) => {
        const readingTime = Math.ceil(readingTimeFloat)
        return selectMessage(
            readingTime,
            translate(
                {
                    id: "theme.blog.post.readingTime.plurals",
                    description:
                        'Pluralized label for "{readingTime} min read". Use as much plural forms (separated by "|") as your language support (see https://www.unicode.org/cldr/cldr-aux/charts/34/supplemental/language_plural_rules.html)',
                    message: "One min read|{readingTime} min read",
                },
                { readingTime },
            ),
        )
    }
}

function MaybeLink({ href, children, ...props }) {
    if (href) {
        return (
            <Link href={href} {...props}>
                {children}
            </Link>
        )
    }
    return <>{children}</>
}

function Author({ author }) {
    const { name, url, email } = author
    if (!name) return null
    const link = url || (email && `mailto:${email}`) || undefined
    return (
        <span itemProp="author" itemScope itemType="https://schema.org/Person">
            <MaybeLink href={link} itemProp="url" className={styles.authorLink}>
                <span itemProp="name">{name}</span>
            </MaybeLink>
        </span>
    )
}

export default function BlogPostItemHeader() {
    const { metadata, isBlogPostPage } = useBlogPost()
    const { permalink, title, date, formattedDate, readingTime, tags, authors } = metadata
    const readingTimePlural = useReadingTimePlural()
    const named = authors.filter((a) => a.name)

    return (
        <header className={styles.header}>
            {isBlogPostPage && tags.length > 0 && (
                <ul className={styles.tags}>
                    {tags.map(({ label, permalink: tagPermalink }) => (
                        <li key={tagPermalink}>
                            <Link href={tagPermalink} className={styles.tag}>
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}

            {isBlogPostPage ? (
                <h1 className={styles.title} itemProp="headline">
                    {title}
                </h1>
            ) : (
                <h2 className={clsx(styles.title, styles.titleList)} itemProp="headline">
                    <Link itemProp="url" to={permalink} className={styles.titleLink}>
                        {title}
                    </Link>
                </h2>
            )}

            <div className={styles.meta}>
                <time dateTime={date} itemProp="datePublished">
                    {formattedDate}
                </time>
                {typeof readingTime !== "undefined" && (
                    <span className={styles.metaItem}>
                        <span aria-hidden="true">·</span>
                        <span>{readingTimePlural(readingTime)}</span>
                    </span>
                )}
                {named.map((author, idx) => (
                    <span key={idx} className={styles.metaItem}>
                        <span aria-hidden="true">·</span>
                        <Author author={author} />
                    </span>
                ))}
            </div>
        </header>
    )
}
