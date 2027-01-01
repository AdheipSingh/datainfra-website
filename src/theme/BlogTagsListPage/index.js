import React from "react"
import clsx from "clsx"
import {
    PageMetadata,
    HtmlClassNameProvider,
    ThemeClassNames,
    translateTagsPageTitle,
    listTagsByLetters,
} from "@docusaurus/theme-common"
import Head from "@docusaurus/Head"
import Link from "@docusaurus/Link"
import BlogLayout from "@theme/BlogLayout"
import SearchMetadata from "@theme/SearchMetadata"
import listStyles from "@site/src/theme/BlogListPage/styles.module.css"
import styles from "./styles.module.css"

// Swizzled from @docusaurus/theme-classic 2.4.1 BlogTagsListPage (with its
// TagsListByLetter): the same title and the tags grouped by first letter,
// drawn as the site's pills.
// The tag index lists the tags; tag pages repeat the posts' own text.
// Keep it crawlable, out of the index.
export default function BlogTagsListPage({ tags, sidebar }) {
    const title = translateTagsPageTitle()
    const letterList = listTagsByLetters(tags)
    return (
        <HtmlClassNameProvider
            className={clsx(ThemeClassNames.wrapper.blogPages, ThemeClassNames.page.blogTagsListPage)}
        >
            <PageMetadata title={title} />
            <SearchMetadata tag="blog_tags_list" />
            <Head>
                <meta name="robots" content="noindex, follow" />
            </Head>
            <BlogLayout sidebar={sidebar}>
                <header className={listStyles.opening}>
                    <div className="bz-container">
                        <div className={listStyles.openingInner}>
                            <span className="bz-eyebrow bz-eyebrow--accent">Blog</span>
                            <h1 className={clsx("bz-h1", listStyles.openingTitle)}>{title}</h1>
                        </div>
                    </div>
                </header>
                <section className={listStyles.posts}>
                    <div className="bz-container">
                        {letterList.map((letterEntry) => (
                            <article key={letterEntry.letter} className={styles.letter}>
                                <h2 className={styles.letterHeading}>{letterEntry.letter}</h2>
                                <ul className={styles.tagList}>
                                    {letterEntry.tags.map((tag) => (
                                        <li key={tag.permalink}>
                                            <Link href={tag.permalink} className={styles.tag}>
                                                {tag.label}
                                                <span className={styles.tagCount}>{tag.count}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </section>
            </BlogLayout>
        </HtmlClassNameProvider>
    )
}
