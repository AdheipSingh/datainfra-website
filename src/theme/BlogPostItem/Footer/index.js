import React from "react"
import BlogPostItemFooter from "@theme-original/BlogPostItem/Footer"
import { useBlogPost } from "@docusaurus/theme-common/internal"

// On a post page the tags show as pills in the header (BlogPostItem/Header),
// so the footer's "Tags:" row would repeat them. The site sets no edit URL,
// so a post page's footer has nothing else to show. Anywhere else, and if an
// edit URL is ever set, the theme's footer renders as before.
export default function BlogPostItemFooterWrapper(props) {
    const { metadata, isBlogPostPage } = useBlogPost()
    if (isBlogPostPage && !metadata.editUrl) return null
    return <BlogPostItemFooter {...props} />
}
