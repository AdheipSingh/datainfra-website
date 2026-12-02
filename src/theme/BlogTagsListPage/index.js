import React from "react"
import BlogTagsListPage from "@theme-original/BlogTagsListPage"
import Head from "@docusaurus/Head"

// The tag index lists the tags; tag pages repeat the posts' own text.
// Keep it crawlable, out of the index.
export default function BlogTagsListPageWrapper(props) {
    return (
        <>
            <BlogTagsListPage {...props} />
            <Head>
                <meta name="robots" content="noindex, follow" />
            </Head>
        </>
    )
}
