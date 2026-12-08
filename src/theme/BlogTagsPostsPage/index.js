import React from "react"
import clsx from "clsx"
import Translate, { translate } from "@docusaurus/Translate"
import { PageMetadata, HtmlClassNameProvider, ThemeClassNames, usePluralForm } from "@docusaurus/theme-common"
import Head from "@docusaurus/Head"
import Link from "@docusaurus/Link"
import BlogLayout from "@theme/BlogLayout"
import BlogListPaginator from "@theme/BlogListPaginator"
import SearchMetadata from "@theme/SearchMetadata"
import PostCard from "@site/src/theme/BlogListPage/PostCard"
import styles from "@site/src/theme/BlogListPage/styles.module.css"

// Swizzled from @docusaurus/theme-classic 2.4.1 BlogTagsPostsPage. Same
// title, link and posts; the posts show as the blog list's cards.
// Tag pages repeat the posts' own text. Keep them crawlable, out of the index.

// Very simple pluralization: probably good enough for now
function useBlogPostsPlural() {
    const { selectMessage } = usePluralForm()
    return (count) =>
        selectMessage(
            count,
            translate(
                {
                    id: "theme.blog.post.plurals",
                    description:
                        'Pluralized label for "{count} posts". Use as much plural forms (separated by "|") as your language support (see https://www.unicode.org/cldr/cldr-aux/charts/34/supplemental/language_plural_rules.html)',
                    message: "One post|{count} posts",
                },
                { count },
            ),
        )
}

function useBlogTagsPostsPageTitle(tag) {
    const blogPostsPlural = useBlogPostsPlural()
    return translate(
        {
            id: "theme.blog.tagTitle",
            description: "The title of the page for a blog tag",
            message: '{nPosts} tagged with "{tagName}"',
        },
        { nPosts: blogPostsPlural(tag.count), tagName: tag.label },
    )
}

function BlogTagsPostsPageMetadata({ tag }) {
    const title = useBlogTagsPostsPageTitle(tag)
    return (
        <>
            <PageMetadata title={title} />
            <SearchMetadata tag="blog_tags_posts" />
            <Head>
                <meta name="robots" content="noindex, follow" />
            </Head>
        </>
    )
}

function BlogTagsPostsPageContent({ tag, items, sidebar, listMetadata }) {
    const title = useBlogTagsPostsPageTitle(tag)
    return (
        <BlogLayout sidebar={sidebar}>
            <header className={styles.opening}>
                <div className="bz-container">
                    <div className={styles.openingInner}>
                        <span className="bz-eyebrow bz-eyebrow--accent">Blog</span>
                        <h1 className={clsx("bz-h1", styles.openingTitle)}>{title}</h1>
                        <Link href={tag.allTagsPath} className={styles.openingLink}>
                            <Translate
                                id="theme.tags.tagsPageLink"
                                description="The label of the link targeting the tag list page"
                            >
                                View All Tags
                            </Translate>
                        </Link>
                    </div>
                </div>
            </header>
            <section className={styles.posts}>
                <div className="bz-container">
                    <div className={styles.blogGrid}>
                        {items.map((item) => (
                            <PostCard post={item.content.metadata} key={item.content.metadata.permalink} />
                        ))}
                    </div>
                    <BlogListPaginator metadata={listMetadata} />
                </div>
            </section>
        </BlogLayout>
    )
}

export default function BlogTagsPostsPage(props) {
    return (
        <HtmlClassNameProvider
            className={clsx(ThemeClassNames.wrapper.blogPages, ThemeClassNames.page.blogTagPostListPage)}
        >
            <BlogTagsPostsPageMetadata {...props} />
            <BlogTagsPostsPageContent {...props} />
        </HtmlClassNameProvider>
    )
}
