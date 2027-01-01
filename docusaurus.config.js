// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require("prism-react-renderer/themes/github")
const darkCodeTheme = require("prism-react-renderer/themes/dracula")
const fs = require("fs")
const path = require("path")
const wattplaneDocs = require("./wattplane-docs.map.json")
const wrapTables = require("./src/wattplane/wrapTables")
const wrapDiagrams = require("./src/wattplane/wrapDiagrams")

// One description for the blog: the /blog page and the RSS and Atom feeds.
const BLOG_DESCRIPTION = "Technical deep-dives on GPU infrastructure, distributed training, RDMA networking, and Kubernetes for AI workloads."

// @docusaurus/theme-mermaid 2.4.1 draws with mermaid 9, which imports
// cytoscape/dist/cytoscape.umd.js. The cytoscape in package-lock.json (3.35)
// exports that file to require() only, so webpack finds no file for the
// import and the build stops. This points webpack at the file, in the
// cytoscape that mermaid gets (found from mermaid's folder, which theme-mermaid
// gets), wherever the install puts it.
function mermaidCytoscape() {
    const mermaid = require.resolve("mermaid", { paths: [path.dirname(require.resolve("@docusaurus/theme-mermaid"))] })
    const cytoscape = require.resolve("cytoscape", { paths: [path.dirname(mermaid)] })
    return {
        name: "mermaid-cytoscape",
        configureWebpack() {
            return {
                resolve: {
                    alias: {
                        "cytoscape/dist/cytoscape.umd.js$": path.join(path.dirname(cytoscape), "cytoscape.umd.js"),
                    },
                },
            }
        },
    }
}

/** @type {import('@docusaurus/types').Config} */
const config = {
    title: "BaaZ",
    titleDelimiter: "|",
    favicon: "img/favicon.png",

    // Set the production url of your site here
    url: "https://baaz.dev",
    // Set the /<baseUrl>/ pathname under which your site is served
    // For GitHub pages deployment, it is often '/<projectName>/'
    baseUrl: "/",

    // One canonical URL form everywhere: slashless (matches blog posts,
    // nav/footer links, JSON-LD url values, and the sitemap). See seo spec T3/D2.
    trailingSlash: false,

    staticDirectories: ["static"],
    // GitHub pages deployment config.
    // If you aren't using GitHub pages, you don't need these.
    organizationName: "BaaZ", // Usually your GitHub org/user name.
    projectName: "BaaZ", // Usually your repo name.

    onBrokenLinks: "throw",
    onBrokenMarkdownLinks: "throw",

    // The WattPlane release whose docs /wattplane/docs shows. The docs bar
    // shows it too. One line in wattplane-docs.ref, a tag.
    customFields: {
        wattplaneDocsRef: fs.readFileSync("./wattplane-docs.ref", "utf8").trim(),
    },

    // Diagrams written as ```mermaid blocks (the Architecture page of the
    // WattPlane docs has them). Their colors are in themeConfig.mermaid.
    markdown: {
        mermaid: true,
    },
    themes: ["@docusaurus/theme-mermaid"],

    plugins: [
        mermaidCytoscape,
        // The WattPlane docs, at /wattplane/docs. The pages are not in this
        // repository: scripts/fetch-wattplane-docs.mjs puts them into
        // wattplane-docs/ (git-ignored) before every build and dev server,
        // from the WattPlane repository at the tag in wattplane-docs.ref.
        // The sidebar and the docs home are built from wattplane-docs.map.json.
        [
            "@docusaurus/plugin-content-docs",
            {
                id: "wattplane",
                path: "wattplane-docs",
                routeBasePath: wattplaneDocs.route.replace(/^\//, ""),
                sidebarPath: require.resolve("./sidebarsWattplane.js"),
                rehypePlugins: [wrapTables, wrapDiagrams],
                // "Edit this page" opens the page's file on main.
                editUrl: ({ docPath }) =>
                    `https://github.com/${wattplaneDocs.repo}/edit/main/${wattplaneDocs.docsFolder}/${docPath}`,
            },
        ],
    ],

    // Even if you don't use internalization, you can use this field to set useful
    // metadata like html lang. For example, if your site is Chinese, you may want
    // to replace "en" with "zh-Hans".
    i18n: {
        defaultLocale: "en",
        locales: ["en"],
    },

    // Self-hosted Geist and Geist Mono (both preloaded) + SEO tags
    headTags: [
        {
            tagName: "link",
            attributes: {
                rel: "preload",
                href: "/fonts/Geist-Variable.woff2",
                as: "font",
                type: "font/woff2",
                crossorigin: "anonymous",
            },
        },
        // Geist Mono too: the mono eyebrows and labels use line-height
        // normal, so a late swap would move the content below them.
        {
            tagName: "link",
            attributes: {
                rel: "preload",
                href: "/fonts/GeistMono-Variable.woff2",
                as: "font",
                type: "font/woff2",
                crossorigin: "anonymous",
            },
        },
        // The fonts' @font-face rules live here, where webpack does not rewrite
        // their URLs, so each font loads once, from /fonts/, as preloaded.
        {
            tagName: "style",
            attributes: {},
            innerHTML:
                '@font-face{font-family:"Geist";src:url("/fonts/Geist-Variable.woff2") format("woff2");font-weight:100 900;font-style:normal;font-display:swap}' +
                '@font-face{font-family:"Geist Mono";src:url("/fonts/GeistMono-Variable.woff2") format("woff2");font-weight:100 900;font-style:normal;font-display:swap}',
        },
        // Organization structured data lives on the home page only
        // (src/pages/index.js), so the home page carries exactly one block.
        // WebSite structured data
        {
            tagName: "script",
            attributes: {
                type: "application/ld+json",
            },
            innerHTML: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "WebSite",
                "@id": "https://baaz.dev/#website",
                "name": "BaaZ",
                "url": "https://baaz.dev",
                "publisher": { "@id": "https://baaz.dev/#organization" }
            }),
        },
    ],
    presets: [
        [
            "classic",
            /** @type {import('@docusaurus/preset-classic').Options} */
            ({
                docs: false,
                blog: {
                    showReadingTime: true,
                    // No /blog/archive page: it repeats the post list. 301 to /blog in vercel.json.
                    archiveBasePath: null,
                    blogSidebarCount: 0,
                    postsPerPage: 21,
                    blogTitle: "GPU Infrastructure Blog",
                    blogDescription: BLOG_DESCRIPTION,
                    feedOptions: {
                        type: "all",
                        title: "BaaZ GPU Infrastructure Blog",
                        description: BLOG_DESCRIPTION,
                        copyright: `Copyright ${new Date().getFullYear()} BaaZ`,
                    },
                },
                theme: {
                    // wattplane-docs.css styles the WattPlane docs only: every
                    // rule in it starts with html.plugin-id-wattplane.
                    customCss: [
                        require.resolve("./src/css/custom.css"),
                        require.resolve("./src/css/wattplane-docs.css"),
                    ],
                },
                sitemap: {
                    changefreq: "weekly",
                    priority: 0.5,
                    ignorePatterns: [
                        "/blog/tags/**",
                        "/blog/tags",
                        "/blog/archive",
                    ],
                    filename: "sitemap.xml",
                },
                gtag: {
                    trackingID: 'G-SE6ECS8M22',
                    anonymizeIP: true,
                },
            }),
        ],
    ],

    themeConfig:
        /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
        ({
            // Dark only. No color-mode toggle.
            colorMode: {
                defaultMode: "dark",
                disableSwitch: true,
                respectPrefersColorScheme: false,
            },
            // Social card for link previews (OpenGraph/Twitter). 1200x630.
            image: "img/og-default.png",
            prism: {
                theme: lightCodeTheme,
                darkTheme: darkCodeTheme,
            },
            // The diagrams of the WattPlane docs, in the site's colors
            // (the --bz-* tokens of src/css/custom.css, written out: Mermaid
            // reads colors, not CSS variables). Mermaid takes one set of
            // colors for both themes, so both use it; on a light page
            // wattplane-docs.css sets the diagram on a dark panel.
            // A diagram is drawn at its own size: a wide one shrinks to the
            // page only down to three quarters of it, so that its words stay
            // readable, and one wider than that scrolls sideways in its box
            // (src/theme/Mermaid, src/wattplane/wrapDiagrams.js), as a table does.
            mermaid: {
                theme: { light: "base", dark: "base" },
                options: {
                    flowchart: { useMaxWidth: false },
                    sequence: { useMaxWidth: false },
                    themeVariables: {
                        darkMode: true,
                        fontFamily: "Geist, Inter, system-ui, sans-serif",
                        fontSize: "14px",
                        background: "#0B1019",
                        textColor: "#C9D1DC",
                        lineColor: "#7C8695",
                        primaryColor: "#111826",
                        primaryTextColor: "#E9EDF3",
                        primaryBorderColor: "#3C5CA4",
                        secondaryColor: "#0E131C",
                        secondaryTextColor: "#C9D1DC",
                        secondaryBorderColor: "#2A303B",
                        tertiaryColor: "#0E131C",
                        tertiaryTextColor: "#C9D1DC",
                        tertiaryBorderColor: "#2A303B",
                        mainBkg: "#111826",
                        nodeBorder: "#3C5CA4",
                        nodeTextColor: "#E9EDF3",
                        clusterBkg: "#0E131C",
                        clusterBorder: "#2A303B",
                        titleColor: "#C9D1DC",
                        edgeLabelBackground: "#0B1019",
                        actorBkg: "#111826",
                        actorBorder: "#3C5CA4",
                        actorTextColor: "#E9EDF3",
                        actorLineColor: "#2A303B",
                        signalColor: "#A3ACB9",
                        signalTextColor: "#C9D1DC",
                        labelBoxBkgColor: "#111826",
                        labelBoxBorderColor: "#3C5CA4",
                        labelTextColor: "#E9EDF3",
                        loopTextColor: "#C9D1DC",
                        noteBkgColor: "#0E131C",
                        noteBorderColor: "#2A303B",
                        noteTextColor: "#C9D1DC",
                        activationBkgColor: "#111826",
                        activationBorderColor: "#3C5CA4",
                    },
                },
            },
            metadata: [
                {
                    name: "google-site-verification",
                    content: "F-amoPl8NKGeeJ6Si2xDPtfin2HE6TR9mbIYKKedFDw",
                },
                {
                    name: "description",
                    content: "BaaZ does the engineering for distributed GPU compute at energy sites and GPU clusters in racks, from bare metal to running models.",
                },
                {
                    property: "og:type",
                    content: "website",
                },
                {
                    property: "og:site_name",
                    content: "BaaZ",
                },
                {
                    property: "og:locale",
                    content: "en_US",
                },
                {
                    name: "twitter:card",
                    content: "summary_large_image",
                },
                {
                    name: "twitter:site",
                    content: "@baazhq",
                },
                {
                    name: "robots",
                    content: "index, follow",
                },
                {
                    name: "author",
                    content: "BaaZ",
                },
            ],
        }),
}

module.exports = config
