import React from "react"
import BlogTagsPostsPage from "@theme-original/BlogTagsPostsPage"
import Head from "@docusaurus/Head"

// Tag pages repeat the posts' own text. Keep them crawlable, out of the index.
export default function BlogTagsPostsPageWrapper(props) {
    return (
        <>
            <BlogTagsPostsPage {...props} />
            <Head>
                <meta name="robots" content="noindex, follow" />
            </Head>
        </>
    )
}
