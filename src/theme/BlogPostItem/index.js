import React from "react"
import BlogPostItem from "@theme-original/BlogPostItem"
import ArticleEndBlock from "@site/src/components/ArticleEndBlock"
import Head from "@docusaurus/Head"
import { useBlogPost } from "@docusaurus/theme-common/internal"
import useDocusaurusContext from "@docusaurus/useDocusaurusContext"
import styles from "./styles.module.css"

// Tags whose posts should be excluded from search indexing.
// Empty since 2026-09: the legacy SaaS/control-plane posts are full
// engineering articles and are indexable again (see seo spec, D1/T5).
const NOINDEX_TAGS = new Set([])

function hasNoindexTag(tags) {
    if (!tags || tags.length === 0) return false
    return tags.some((t) => {
        const label = typeof t === "string" ? t : t?.label
        if (!label) return false
        return NOINDEX_TAGS.has(label.toLowerCase())
    })
}

const SITE = "https://baaz.dev"
// The home page's Organization block and the /about Person block.
const ORGANIZATION_ID = `${SITE}/#organization`
const FOUNDER_ID = `${SITE}/#founder`
const FOUNDER_URL = `${SITE}/about`
const absolute = (path) => (/^https?:\/\//.test(path) ? path : `${SITE}/${String(path).replace(/^\//, "")}`)

// BlogPosting and BreadcrumbList markup, on the post's own page only: list
// and tag pages render every post through this component too, and must not
// claim to be each post.
function BlogPostStructuredData() {
    const { siteConfig } = useDocusaurusContext()
    const { metadata, isBlogPostPage } = useBlogPost()
    if (!isBlogPostPage || !metadata) return null

    const { title, description, date, authors, permalink, tags, frontMatter = {} } = metadata

    const noindex = hasNoindexTag(tags)
    const url = `${SITE}${permalink}`
    // `updated` is an optional front matter date for a post revised later.
    const dateModified = frontMatter.updated ? new Date(frontMatter.updated).toISOString() : date

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": title,
        "description": description,
        "image": absolute(frontMatter.image || siteConfig.themeConfig.image),
        "datePublished": date,
        "dateModified": dateModified,
        "url": url,
        "author": authors && authors.length > 0 ? {
            "@type": "Person",
            // The founder's author entry points at the Person block on /about.
            // Any other author is a Person of their own, with a url only if
            // blog/authors.yml gives one.
            ...(authors[0].url === FOUNDER_URL && { "@id": FOUNDER_ID }),
            "name": authors[0].name || "BaaZ",
            ...(authors[0].url && { "url": authors[0].url }),
        } : {
            "@type": "Organization",
            "@id": ORGANIZATION_ID,
            "name": "BaaZ",
            "url": SITE
        },
        "publisher": {
            "@type": "Organization",
            "@id": ORGANIZATION_ID,
            "name": "BaaZ",
            "url": SITE,
            "logo": {
                "@type": "ImageObject",
                "url": `${SITE}/img/logo-square.png`
            }
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": url
        }
    }

    const breadcrumb = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${SITE}/blog` },
            { "@type": "ListItem", "position": 3, "name": title, "item": url },
        ],
    }

    return (
        <Head>
            {/* Noindex legacy / off-topic posts so they don't dilute topical authority */}
            {noindex && <meta name="robots" content="noindex, follow" />}
            {!noindex && (
                <script type="application/ld+json">
                    {JSON.stringify(structuredData)}
                </script>
            )}
            <script type="application/ld+json">
                {JSON.stringify(breadcrumb)}
            </script>
        </Head>
    )
}

// Shared end block (link to the post's door + related reading) appended to
// every full blog post page - replaces per-post generic call CTAs.
function PostEndBlock() {
    let metadata = null
    let isBlogPostPage = false

    try {
        const blogPost = useBlogPost()
        metadata = blogPost?.metadata
        isBlogPostPage = blogPost?.isBlogPostPage
    } catch (e) {
        return null
    }

    if (!isBlogPostPage || !metadata) return null

    const tags = (metadata.tags || []).map((t) =>
        typeof t === "string" ? t : t?.label
    )

    return (
        <div className={styles.endBlock}>
            <ArticleEndBlock tags={tags} currentUrl={metadata.permalink} />
        </div>
    )
}

export default function BlogPostItemWrapper(props) {
    return (
        <>
            <BlogPostStructuredData />
            <BlogPostItem {...props} />
            <PostEndBlock />
        </>
    )
}
