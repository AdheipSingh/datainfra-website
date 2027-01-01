import React from "react"
import Translate, { translate } from "@docusaurus/Translate"
import { PageMetadata } from "@docusaurus/theme-common"
import Head from "@docusaurus/Head"
import Layout from "@theme/Layout"
import { Navbar } from "@site/src/components/Layout"
import styles from "./NotFound.module.css"

// The 404 page: Docusaurus's own text, with the site Navbar and the dark
// tokens. It stays out of the index.
export default function NotFound() {
    return (
        <>
            <PageMetadata
                title={translate({
                    id: "theme.NotFound.title",
                    message: "Page Not Found",
                })}
            />
            <Head>
                <meta name="robots" content="noindex" />
            </Head>
            <Layout>
                <Navbar />
                <main className={styles.main}>
                    <div className="bz-container">
                        <div className={styles.column}>
                            <h1 className="bz-h1">
                                <Translate
                                    id="theme.NotFound.title"
                                    description="The title of the 404 page">
                                    Page Not Found
                                </Translate>
                            </h1>
                            <p className={styles.text}>
                                <Translate
                                    id="theme.NotFound.p1"
                                    description="The first paragraph of the 404 page">
                                    We could not find what you were looking for.
                                </Translate>
                            </p>
                            <p className={styles.text}>
                                <Translate
                                    id="theme.NotFound.p2"
                                    description="The 2nd paragraph of the 404 page">
                                    Please contact the owner of the site that linked you to the
                                    original URL and let them know their link is broken.
                                </Translate>
                            </p>
                        </div>
                    </div>
                </main>
            </Layout>
        </>
    )
}
