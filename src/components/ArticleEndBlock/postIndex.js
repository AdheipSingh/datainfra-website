// Static index of the blog posts and the case study, for "Related reading".
// Each entry carries the door its post belongs to (networking, energy-sites
// or archive); related reading stays behind the post's own door.
// Keep in sync when publishing a post (scripts/blog-check.mjs checks it).

export const POST_INDEX = [
    {
        title: "Contributing a Queue Validator to the KAI Scheduler",
        url: "/blog/contributing-queue-validator-kai-scheduler",
        tags: ["gpu", "kubernetes", "kai-scheduler", "open-source"],
        door: "networking",
    },
    {
        title: "Dual-Network Kubernetes Pods with RDMA on NVIDIA GH200: A Hands-On Guide",
        url: "/blog/dual-network-rdma-kubernetes-gh200",
        tags: ["gpu", "rdma", "kubernetes", "networking", "gh200", "nccl", "tutorial"],
        door: "networking",
    },
    {
        title: "GPU-to-GPU Communication Across Nodes: What Actually Works",
        url: "/blog/gpu-to-gpu-communication-across-nodes",
        tags: ["gpu", "infrastructure", "networking", "distributed-training", "nvlink", "infiniband", "rdma"],
        door: "networking",
    },
    {
        title: "Adding Global Config to the NVIDIA Network Operator",
        url: "/blog/global-config-nvidia-network-operator",
        tags: ["gpu", "kubernetes", "networking", "rdma", "open-source"],
        door: "networking",
    },
    {
        title: "Understanding Power Management in GPU via PCIe",
        url: "/blog/understanding-power-management-in-gpu-via-pcie",
        tags: ["gpu", "infrastructure", "power-management", "pcie", "monitoring"],
        door: "energy-sites",
    },
    {
        title: "Not a Data Center: Five Places GPUs Run",
        url: "/blog/not-a-data-center-five-places-gpus-run",
        tags: ["gpu", "power-management", "infrastructure"],
        door: "energy-sites",
    },
    {
        title: "Why We Built WattPlane: GPU Power Outside the Data Center",
        url: "/blog/why-we-built-wattplane",
        tags: ["gpu", "power-management", "infrastructure", "wattplane"],
        door: "energy-sites",
    },
    {
        title: "How to Calculate if Your Network is Bottlenecking Distributed Training",
        url: "/blog/network-bottleneck-distributed-training",
        tags: ["gpu", "distributed-training", "networking", "performance", "tutorial"],
        door: "networking",
    },
    {
        title: "Understanding Secondary Networks for GPU Workloads in Kubernetes",
        url: "/blog/secondary-networks-gpu-kubernetes",
        tags: ["gpu", "rdma", "kubernetes", "networking", "nccl", "network-operator", "sr-iov"],
        door: "networking",
    },
    {
        title: "DAC, ACC or AOC: Cabling GPU Nodes to the Switch in the Same Rack",
        url: "/blog/dac-vs-aoc-intra-rack-gpu-cluster",
        tags: ["networking", "infiniband", "gpu", "infrastructure", "cabling", "nvidia"],
        door: "networking",
    },
    {
        title: "ECMP Hash Collisions in a Fat-Tree: Too Few Flows, Not Too Many",
        url: "/blog/ecmp-hash-collisions-fat-tree-ai-clusters",
        tags: ["networking", "infiniband", "gpu", "rdma", "infrastructure", "nvidia"],
        door: "networking",
    },
    {
        title: "Understanding RX vs TX - Making Sense of Network Traffic Direction",
        url: "/blog/understanding-rx-tx-network-traffic-direction",
        tags: ["networking", "monitoring", "infrastructure", "troubleshooting", "mellanox", "nvidia"],
        door: "networking",
    },
    {
        title: "Case study: RDMA on bare-metal Kubernetes",
        url: "/case-studies/rdma-kubernetes",
        tags: ["gpu", "rdma", "kubernetes", "networking", "distributed-training", "nccl"],
        door: "networking",
    },
    {
        title: "Getting Started with Secondary Networks in Kubernetes",
        url: "/blog/getting-started-secondary-networks-kubernetes",
        tags: ["gpu", "kubernetes", "networking", "rdma", "network-operator", "tutorial"],
        door: "networking",
    },
    {
        title: "Centralised Control Planes for SaaS - Part 1: SaaS Business Models",
        url: "/blog/centralised-control-planes-for-saas-infra-part-1",
        tags: ["saas", "control-planes"],
        door: "archive",
    },
    {
        title: "Centralised Control Planes for SaaS - Part 2: Stateless Async Event Handling",
        url: "/blog/centralised-control-planes-for-saas-part-2",
        tags: ["saas", "control-planes"],
        door: "archive",
    },
    {
        title: "Centralised Control Planes for SaaS - Part 3: Logical and Physical Models",
        url: "/blog/centralised-control-planes-for-saas-part-3",
        tags: ["saas", "control-planes"],
        door: "archive",
    },
    {
        title: "State Management for Infra Products - Part 1: State Machines vs Observed State",
        url: "/blog/state-machines-vs-observed-state",
        tags: ["saas", "control-planes"],
        door: "archive",
    },
    {
        title: "Demystifying Helm and Operator pattern.",
        url: "/blog/demystifying-helm-and-operator-pattern",
        tags: ["kubernetes", "operator", "control-planes"],
        door: "archive",
    },
]

export const DOOR_TAGS = ["networking", "energy-sites", "archive"]

export function doorOf(tags = []) {
    const set = new Set(tags.map((t) => String(t).toLowerCase()))
    return DOOR_TAGS.find((d) => set.has(d)) || "networking"
}

// Up to `count` posts behind the same door, sharing the most tags with
// `tags`, excluding the current page; index order breaks ties.
export function getRelatedPosts(tags = [], currentUrl = "", count = 3) {
    const tagSet = new Set(tags.map((t) => String(t).toLowerCase()))
    const door = doorOf(tags)
    const rank = (wanted) =>
        POST_INDEX.filter((p) => p.url !== currentUrl && p.door === wanted)
            .map((p, idx) => ({ ...p, score: p.tags.filter((t) => tagSet.has(t)).length, idx }))
            .sort((a, b) => b.score - a.score || a.idx - b.idx)
    const sameDoor = rank(door)
    // Until there are enough energy posts, top the list up from networking.
    // Archive posts are never mixed with the others.
    if (door !== "energy-sites" || sameDoor.length >= count) return sameDoor.slice(0, count)
    return [...sameDoor, ...rank("networking")].slice(0, count)
}
