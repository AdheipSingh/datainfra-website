import React from "react"
import NotFound from "@theme-original/NotFound"
import Head from "@docusaurus/Head"

// The 404 page stays out of the index.
export default function NotFoundWrapper(props) {
    return (
        <>
            <NotFound {...props} />
            <Head>
                <meta name="robots" content="noindex" />
            </Head>
        </>
    )
}
