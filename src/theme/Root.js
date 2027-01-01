import React from 'react';
import Head from '@docusaurus/Head';
import {useLocation} from '@docusaurus/router';
import wattplaneDocs from '@site/wattplane-docs.map.json';

// Breadcrumb names for page segments, matching the breadcrumbs shown on
// the pages. Segments not listed fall back to title-cased slugs.
const SEGMENT_NAMES = {
    'services': 'Services',
    'networking': 'Networking',
    'distributed-gpu-compute': 'Distributed GPU compute',
    'open-source': 'Open source',
    'wattplane': 'WattPlane',
    'partners': 'Partners',
    'about': 'About',
    'contact': 'Contact',
    'blog': 'Blog',
};

// Pages whose visible breadcrumb is not their URL path. /case-studies is a
// redirect, so the case study sits under Networking, as shown on the page.
const TRAILS = {
    '/case-studies/rdma-kubernetes': [
        ['Networking', '/networking'],
        ['Case study', '/case-studies/rdma-kubernetes'],
    ],
};

// Each page of the WattPlane docs (/wattplane/docs/<id>) sits under WattPlane and
// Docs, with its name in wattplane-docs.map.json, as its breadcrumbs show it: a page
// listed under another page comes after that page. The map's groups (Start here,
// Sites, ...) have no address, so they are left out.
function walkDocs(pages, above) {
    pages.forEach((page) => {
        const address = `${wattplaneDocs.route}/${page.id}`;
        const trail = [...above, [page.label, address]];
        TRAILS[address] = trail;
        if (page.under) walkDocs(page.under, trail);
    });
}
wattplaneDocs.groups.forEach((group) =>
    walkDocs(group.pages, [
        ['WattPlane', wattplaneDocs.productPage],
        ['Docs', wattplaneDocs.route],
    ]),
);

function BreadcrumbSchema() {
    const location = useLocation();
    const path = location.pathname;

    if (path === '/') return null;
    // Blog posts carry their own BreadcrumbList (src/theme/BlogPostItem); tag
    // pages and the 404 page need none. /blog keeps this one. So do the WattPlane
    // docs: the docs home (Home > WattPlane > Docs) and each page of the docs,
    // from TRAILS, as the docs' visible breadcrumbs carry no microdata
    // (src/theme/DocBreadcrumbs). An address under the docs that is not a page
    // of the map gets none.
    if (/^\/blog\/.+/.test(path) || path.startsWith('/404')) return null;
    const trail = TRAILS[path.replace(/\/$/, '')];
    if (!trail && path.startsWith(`${wattplaneDocs.route}/`)) return null;

    const segments = path.split('/').filter(Boolean);
    const items = [
        {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://baaz.dev"
        }
    ];

    if (trail) {
        trail.forEach(([name, url], index) => {
            items.push({
                "@type": "ListItem",
                "position": index + 2,
                "name": name,
                "item": `https://baaz.dev${url}`
            });
        });
    }

    let currentPath = '';
    if (!trail) segments.forEach((segment, index) => {
        currentPath += `/${segment}`;
        const name = SEGMENT_NAMES[segment] || segment
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
        items.push({
            "@type": "ListItem",
            "position": index + 2,
            "name": name,
            "item": `https://baaz.dev${currentPath}`
        });
    });

    const breadcrumbData = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": items
    };

    return (
        <Head>
            <script type="application/ld+json">
                {JSON.stringify(breadcrumbData)}
            </script>
        </Head>
    );
}

export default function Root({children}) {
    // Ensure window.gtag exists before the gtag plugin tries to call it
    if (typeof window !== 'undefined' && typeof window.gtag !== 'function') {
        window.dataLayer = window.dataLayer || [];
        window.gtag = function gtag() { window.dataLayer.push(arguments); };
    }

    return (
        <>
            <BreadcrumbSchema />
            {children}
        </>
    );
}
