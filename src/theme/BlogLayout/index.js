import React from "react"
import Layout from "@theme/Layout"
import BlogSidebar from "@theme/BlogSidebar"
import { Navbar } from "@site/src/components/Layout"
import styles from "./styles.module.css"

// Swizzled from @docusaurus/theme-classic 2.4.1 BlogLayout. The site's own
// menu renders once, full width, above the blog column, so blog pages (posts,
// the list, tag pages) get the same menu as the rest of the site.
// The list and tag pages lay out their own sections inside `main`. On a post
// page (html.blog-post-page) the styles put the post in a 720px reading
// column, centered, with the table of contents beside it on wide screens.
export default function BlogLayout(props) {
    const { sidebar, toc, children, ...layoutProps } = props
    return (
        <Layout {...layoutProps}>
            <Navbar />
            <div className={styles.layout}>
                <BlogSidebar sidebar={sidebar} />
                <main className={styles.main} itemScope itemType="http://schema.org/Blog">
                    {children}
                </main>
                {toc && <div className={styles.toc}>{toc}</div>}
            </div>
        </Layout>
    )
}
