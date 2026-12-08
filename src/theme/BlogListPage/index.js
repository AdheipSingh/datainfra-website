import React, { useState, useMemo } from "react"
import clsx from "clsx"
import { PageMetadata, HtmlClassNameProvider, ThemeClassNames } from "@docusaurus/theme-common"
import BlogLayout from "@theme/BlogLayout"
import BlogListPaginator from "@theme/BlogListPaginator"
import SearchMetadata from "@theme/SearchMetadata"
import PostCard from "./PostCard"
import styles from "./styles.module.css"

// Categories for the filter tabs. Every tab looks the same.
const CATEGORIES = [
    { id: "all", label: "All Posts", tags: [] },
    { id: "gpu", label: "GPU Infrastructure", tags: ["gpu", "distributed-training", "nvlink", "pcie", "power-management"] },
    { id: "networking", label: "AI Networking", tags: ["networking", "infiniband", "rdma", "mellanox", "network-analysis"] },
    { id: "kubernetes", label: "Kubernetes", tags: ["kubernetes", "operator"] },
    { id: "saas", label: "SaaS & Control Planes", tags: ["control-planes", "saas"] },
]

// Title and description come from the blog options in docusaurus.config.js.
function BlogListPageMetadata({ metadata }) {
    return (
        <>
            <PageMetadata title={metadata.blogTitle} description={metadata.blogDescription} />
            <SearchMetadata tag="blog_posts_list" />
        </>
    )
}

function SearchBar({ value, onChange }) {
    return (
        <div className={styles.searchWrapper}>
            <svg
                className={styles.searchIcon}
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
            >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
            </svg>
            <input
                type="text"
                placeholder="Search blogs..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={styles.searchInput}
            />
            {value && (
                <button
                    type="button"
                    className={styles.searchClear}
                    onClick={() => onChange("")}
                    aria-label="Clear search"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </button>
            )}
        </div>
    )
}

function CategoryTabs({ categories, activeCategory, onCategoryChange, postCounts }) {
    return (
        <div className={styles.categoryTabs}>
            {categories.map((category) => {
                const active = activeCategory === category.id
                return (
                    <button
                        key={category.id}
                        type="button"
                        aria-pressed={active}
                        className={clsx(styles.categoryTab, active && styles.categoryTabActive)}
                        onClick={() => onCategoryChange(category.id)}
                    >
                        {category.label}
                        <span className={styles.categoryCount}>{postCounts[category.id] || 0}</span>
                    </button>
                )
            })}
        </div>
    )
}

function BlogListPageContent({ metadata, items }) {
    const [searchQuery, setSearchQuery] = useState("")
    const [activeCategory, setActiveCategory] = useState("all")

    // Calculate post counts for each category
    const postCounts = useMemo(() => {
        const counts = { all: items.length }
        CATEGORIES.forEach((category) => {
            if (category.id === "all") return
            counts[category.id] = items.filter((item) => {
                const postTags = item.content.metadata.tags.map((t) => t.label.toLowerCase())
                return category.tags.some((tag) => postTags.includes(tag.toLowerCase()))
            }).length
        })
        return counts
    }, [items])

    // Filter posts by category and search; Docusaurus hands them over newest first
    const filteredItems = useMemo(() => {
        let filtered = items

        // Filter by category
        if (activeCategory !== "all") {
            const category = CATEGORIES.find((c) => c.id === activeCategory)
            if (category) {
                filtered = filtered.filter((item) => {
                    const postTags = item.content.metadata.tags.map((t) => t.label.toLowerCase())
                    return category.tags.some((tag) => postTags.includes(tag.toLowerCase()))
                })
            }
        }

        // Filter by search query
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase()
            filtered = filtered.filter((item) => {
                const { title, description, tags } = item.content.metadata
                const tagLabels = tags.map((t) => t.label.toLowerCase()).join(" ")
                return (
                    title.toLowerCase().includes(query) ||
                    description.toLowerCase().includes(query) ||
                    tagLabels.includes(query)
                )
            })
        }

        return filtered
    }, [items, activeCategory, searchQuery])

    const showFeatured = activeCategory === "all" && !searchQuery

    return (
        <BlogLayout>
            {/* Opening: the blog's title and description from the config */}
            <section className={styles.opening}>
                <div className="bz-container">
                    <div className={styles.openingInner}>
                        <span className="bz-eyebrow bz-eyebrow--accent">Blog</span>
                        <h1 className={clsx("bz-h1", styles.openingTitle)}>{metadata.blogTitle}</h1>
                        <p className={clsx("bz-lead", styles.openingLead)}>{metadata.blogDescription}</p>
                    </div>
                </div>
            </section>

            <section className={styles.posts}>
                <div className="bz-container">
                    {/* Search and Filters */}
                    <div className={styles.filterSection}>
                        <SearchBar value={searchQuery} onChange={setSearchQuery} />
                        <CategoryTabs
                            categories={CATEGORIES}
                            activeCategory={activeCategory}
                            onCategoryChange={setActiveCategory}
                            postCounts={postCounts}
                        />
                    </div>

                    {/* Results Info */}
                    {(searchQuery || activeCategory !== "all") && (
                        <div className={styles.resultsInfo}>
                            <span>
                                {filteredItems.length} {filteredItems.length === 1 ? "article" : "articles"}
                                {searchQuery && ` matching "${searchQuery}"`}
                                {activeCategory !== "all" && ` in ${CATEGORIES.find(c => c.id === activeCategory)?.label}`}
                            </span>
                            <button
                                type="button"
                                className={styles.clearFilters}
                                onClick={() => {
                                    setSearchQuery("")
                                    setActiveCategory("all")
                                }}
                            >
                                Clear filters
                            </button>
                        </div>
                    )}

                    {/* Blog Posts */}
                    {filteredItems.length > 0 ? (
                        <>
                            {/* Featured post (only show when viewing all and no search) */}
                            {showFeatured && (
                                <div className={styles.featured}>
                                    <PostCard post={filteredItems[0].content.metadata} featured />
                                </div>
                            )}

                            {/* Blog Grid */}
                            <div className={styles.blogGrid}>
                                {(showFeatured ? filteredItems.slice(1) : filteredItems).map((item) => (
                                    <PostCard post={item.content.metadata} key={item.content.metadata.permalink} />
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className={styles.noResults}>
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                                <circle cx="11" cy="11" r="8" />
                                <path d="m21 21-4.35-4.35" />
                            </svg>
                            <h3>No articles found</h3>
                            <p>Try adjusting your search or filter to find what you're looking for.</p>
                            <button
                                type="button"
                                className="bz-btn bz-btn--ghost bz-btn--sm"
                                onClick={() => {
                                    setSearchQuery("")
                                    setActiveCategory("all")
                                }}
                            >
                                View all articles
                            </button>
                        </div>
                    )}

                    <BlogListPaginator metadata={metadata} />
                </div>
            </section>
        </BlogLayout>
    )
}

export default function BlogListPage(props) {
    React.useEffect(() => {
        // Hide default navbar elements
        const navItems = document.querySelector(".navbar__items > a")
        const navDiv = document.querySelector(".navbar__items > div")
        if (navItems) navItems.style.display = "none"
        if (navDiv) navDiv.style.display = "none"
    }, [])

    return (
        <HtmlClassNameProvider
            className={clsx(ThemeClassNames.wrapper.blogPages, ThemeClassNames.page.blogListPage)}
        >
            <BlogListPageMetadata metadata={props.metadata} />
            <BlogListPageContent {...props} />
        </HtmlClassNameProvider>
    )
}
