// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require("prism-react-renderer/themes/github")
const darkCodeTheme = require("prism-react-renderer/themes/dracula")
const fs = require("fs")

// One description for the blog: the /blog page and the RSS and Atom feeds.
const BLOG_DESCRIPTION = "Technical deep-dives on GPU infrastructure, distributed training, RDMA networking, and Kubernetes for AI workloads."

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
                    customCss: require.resolve("./src/css/custom.css"),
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
