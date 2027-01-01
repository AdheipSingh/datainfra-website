import React from "react"
import clsx from "clsx"
import Layout from "@theme/Layout"
import Head from "@docusaurus/Head"
import Link from "@docusaurus/Link"
import { PageMetadata } from "@docusaurus/theme-common"
import { Navbar } from "@site/src/components/Layout"
import { BOOKING_URL } from "@site/src/components/Layout/Navbar"
import { ArrowIcon, TalkToUs, STAGE_MARKS } from "@site/src/components/ui"
import styles from "./styles.module.css"

// The page's one action: a free assessment of one site. The menu button and
// the closing button carry the same label and open the booking page.
const CTA = "Book a free assessment"

const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Distributed GPU compute at energy sites",
    "alternateName": "Behind-the-meter GPU compute",
    "url": "https://baaz.dev/distributed-gpu-compute",
    "provider": { "@type": "Organization", "@id": "https://baaz.dev/#organization", "name": "BaaZ", "url": "https://baaz.dev" },
    "areaServed": "Worldwide",
}

// The kinds of energy site the page is for, in the card beside the headline.
// One page serves all of them: there is no page per kind of site.
const SITE_KINDS = [
    { name: "Solar and battery sites", note: "Power that changes by the hour" },
    { name: "Crypto mining sites", note: "Power and space already in place" },
    { name: "EV charging sites", note: "A grid connection shared with chargers" },
]

// The four-part picture under the opening: what is the customer's, and
// where the software layer sits. It is not a process graphic.
const PARTS = [
    { tag: "Yours", name: "Energy", note: "Sites that already have power." },
    { tag: "Yours", name: "Hardware", note: "GPU pods, installed at the sites." },
    {
        tag: "Built with BaaZ",
        name: "Software layer",
        note: "Brings up the pods, joins the sites into one fleet and matches GPU power to supply.",
        layer: true,
    },
    { tag: "Yours to sell", name: "Services", note: "What your customers pay for." },
]

const PROBLEMS = [
    ["GPUs that sit idle", "Each month before the first paying customer is cost without income."],
    ["A pilot that does not repeat", "A first site set up by hand cannot be copied to the next one."],
    ["A team you do not have", "Bring-up, networking, platform and serving are four separate skills."],
    ["A vendor you cannot leave", "A closed platform decides your costs and your roadmap from then on."],
]

// The five stages, in order. The stage rail links to each one by its id.
// A stage is marked by its icon and color (STAGE_MARKS), not by a number.
// A row's text is a string, or words with a link in them (Power's "Sets",
// where the page first speaks of power limits).
const STAGES = [
    {
        id: "bringup",
        name: "Bring-up",
        title: "Every pod on one baseline, brought up remotely.",
        get: "Each pod brought up and accepted the same way, at every site.",
        rows: [
            ["Discovery", "Servers found through their management controllers"],
            ["Baseline", "Firmware, BIOS, operating system and drivers the same on every node"],
            ["GPU systems", "GPU health, PCIe and NVLink checked; GPUs split or passed through where needed"],
            ["Acceptance", "Burn-in under full load before any workload lands"],
        ],
    },
    {
        id: "connect",
        name: "Connect",
        title: "Many small sites, one fleet.",
        get: "Every site joined to one fleet you can run from anywhere.",
        rows: [
            ["Network", "Inside each pod and between sites, with each kind of traffic kept apart"],
            ["Kubernetes", "One platform across sites, with GPU scheduling"],
            ["Remote management", "Check, restart or rebuild any pod from anywhere"],
            ["Security", "Access control, and isolation between tenants and sites"],
        ],
    },
    {
        id: "power",
        name: "Power",
        title: "GPU power that follows each site's supply.",
        get: "Every GPU linked to the energy system from the first day of power.",
        rows: [
            ["Reads", "The energy system: what each site can supply, minute by minute"],
            ["Sets", (
                <>
                    Each GPU's power limit, within its own range. The power layer is{" "}
                    <Link className="bz-link-inline" to="/wattplane">WattPlane</Link>, our open-source project.
                </>
            )],
            ["Protects", "GPUs slow down first. If they must stop, they stop cleanly"],
            ["Measures", "Energy per GPU, per job and per tenant"],
        ],
        // The day drawing sits under this stage's rows.
        drawing: true,
    },
    {
        id: "prove",
        name: "Prove",
        title: "Real workloads and real failures, then the decision to scale.",
        get: "Measured numbers from the pilot. The fleet is judged against them.",
        rows: [
            ["Real workloads", "Output and speed at each power level, on the models you plan to sell"],
            ["Day and night", "How the pod behaves as supply rises and falls"],
            ["Failure tests", "Power down to reserve, readings cut, a GPU pulled, a link dropped"],
        ],
    },
    {
        id: "operate",
        name: "Operate",
        title: "Your team runs the fleet, or we do.",
        get: "A fleet that grows one site at a time.",
        rows: [
            ["Who runs it", "Your team, with our runbooks, code and training, or BaaZ under an agreement"],
            ["Power", "Each GPU kept within its site's supply"],
            ["Health", "Heat, errors, power and use across every pod. Failing parts get flagged early."],
            ["Updates", "Pushed to every pod remotely"],
            ["New sites", "Brought up from the same baseline and tested the same way"],
        ],
    },
]

// What the fleet can sell. They are the customer's services, not BaaZ's.
const SERVICES = [
    ["Dedicated GPUs", "Whole GPUs or whole servers reserved for one customer."],
    ["GPU cloud", "Self-service GPU instances for many customers, each kept apart."],
    ["Developer platforms", "Notebooks and workspaces for teams, with GPUs shared between users."],
    ["Model endpoints", "Open models served from your sites and billed by use."],
    ["Batch and fine-tuning jobs", "Work that can wait, run when a site has power to spare."],
    ["Capacity for another cloud", "Supply for a cloud that already has customers."],
]

// The day drawing in the Power stage, on a 1088 by 200 grid. It is an illustration
// and carries no figures: the power one site can give over a day, and the
// power the GPUs draw, in hourly steps that stay under it.
const DAY_SUPPLY =
    "M0,164.8 L22.7,167.5 L45.3,168.1 L68,168.6 L90.7,169.2 L113.3,169.8 L136,170.4 L158.7,171 L181.3,171.6 " +
    "L204,172.2 L226.7,172.7 L249.3,173.3 L272,173.2 L294.7,167.9 L317.3,155.8 L340,138.8 L362.7,120.3 " +
    "L385.3,101.3 L408,82.5 L430.7,64.8 L453.3,48.8 L476,35.2 L498.7,24.5 L521.3,17.2 L544,13.4 L566.7,13.4 " +
    "L589.3,17.2 L612,24.5 L634.7,35.2 L657.3,48.8 L680,64.8 L702.7,82.5 L725.3,101.3 L748,115 L770.7,121 " +
    "L793.3,121.1 L929.3,121.1 L952,123.4 L974.7,128.7 L997.3,136.4 L1020,144 L1042.7,151.6 L1065.3,159.3 " +
    "L1088,164.8"
const DAY_GPU =
    "M0,180.1 H317.3 V160.6 H362.7 V130.5 H408 V98.3 H453.3 V69.7 H498.7 V49 H544 V42.8 H589.3 V58.1 " +
    "H634.7 V83.3 H680 V114.3 H725.3 V130.4 H770.7 V134.5 H816 V139.8 H861.3 V145.2 H906.7 V151.8 " +
    "H952 V162.2 H997.3 V171.3 H1042.7 V178.7 H1088"

function DayDrawing() {
    return (
        <figure className={styles.figure}>
            <div className={styles.legend}>
                <span className={styles.key}>
                    <span className={styles.keyLine} aria-hidden="true" />
                    Power the site can give
                </span>
                <span className={styles.key}>
                    <span className={clsx(styles.keyLine, styles.keyLineGpu)} aria-hidden="true" />
                    Power the GPUs draw
                </span>
            </div>
            <svg
                className={styles.plot}
                role="img"
                aria-label="Over one day, the power a site can give rises and falls. The power the GPUs draw moves in steps and stays under it."
                viewBox="0 0 1088 200"
            >
                <line x1="362.7" y1="12" x2="362.7" y2="188" stroke="var(--bz-line)" strokeWidth="1" />
                <line x1="725.3" y1="12" x2="725.3" y2="188" stroke="var(--bz-line)" strokeWidth="1" />
                <path d={`${DAY_SUPPLY} L1088,188 L0,188 Z`} fill="var(--bz-ink-2)" fillOpacity="0.07" />
                <path d={`${DAY_GPU} V188 H0 Z`} fill="var(--bz-accent)" fillOpacity="0.18" />
                <path d={DAY_SUPPLY} fill="none" stroke="var(--bz-ink-2)" strokeWidth="2" strokeLinejoin="round" />
                <path d={DAY_GPU} fill="none" stroke="var(--bz-accent)" strokeWidth="2.5" strokeLinejoin="round" />
                <line x1="0" y1="188" x2="1088" y2="188" stroke="var(--bz-line-strong)" strokeWidth="1" />
            </svg>
            <div className={styles.bands}>
                <span className="bz-label">Night</span>
                <span className="bz-label">Day</span>
                <span className="bz-label">Evening</span>
            </div>
            <figcaption className={styles.caption}>Illustration: power at one site over one day.</figcaption>
        </figure>
    )
}

function Stage({ stage, alt }) {
    const { Icon, tone } = STAGE_MARKS[stage.id]
    return (
        <section
            id={stage.id}
            className={clsx("bz-section bz-section--72 bz-rule", styles.stage, alt && styles.stageAlt)}
        >
            <div className={clsx("bz-container", styles.stageInner)}>
                <div className={styles.stageHead}>
                    <span className={clsx("bz-eyebrow", styles.stageEyebrow, tone)}>
                        <Icon size={14} />
                        {stage.name}
                    </span>
                    <h2 className="bz-h2">{stage.title}</h2>
                    <div className={styles.get}>
                        <span className="bz-label">YOU GET</span>
                        <p className={styles.getText}>{stage.get}</p>
                    </div>
                    {stage.link && (
                        <Link className={clsx("bz-link-arrow", styles.stageLink)} to={stage.link.to}>
                            {stage.link.label}
                            <ArrowIcon />
                        </Link>
                    )}
                </div>
                <dl className={styles.rows}>
                    {stage.rows.map(([name, text]) => (
                        <div className={styles.row} key={name}>
                            <dt className={styles.rowName}>{name}</dt>
                            <dd className={styles.rowText}>{text}</dd>
                        </div>
                    ))}
                </dl>
                {stage.drawing && <DayDrawing />}
            </div>
        </section>
    )
}

export default function DistributedGpuCompute() {
    return (
        <Layout
            title="Behind-the-Meter GPU Compute at Energy Sites"
            description="Distributed GPU compute at energy sites, behind the meter. Five stages: bring up the pods, join them as one fleet, match GPU power to supply, prove it, run it."
        >
            <PageMetadata image="/img/og-energy-sites.png" />
            <Head>
                <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
            </Head>
            <Navbar cta={{ label: CTA, href: BOOKING_URL }} />
            <main className={styles.page}>
                {/* Opening: the headline, the kinds of site beside it, then the four-part picture */}
                <section className={styles.opening}>
                    <div className={clsx("bz-container", styles.openingInner)}>
                        <div className={styles.openingTop}>
                            <div className={styles.openingText}>
                                <span className="bz-eyebrow bz-eyebrow--accent">Solution · Distributed GPU compute at energy sites</span>
                                <h1 className={clsx("bz-h1 bz-h1--60", styles.h1)}>Your GPU pods at energy sites, run as one fleet.</h1>
                                <p className={clsx("bz-lead", styles.lead)}>
                                    Energy and hardware are yours. Services are what you sell. In between is a software layer, and it has to be built.
                                </p>
                                <p className={styles.built}>
                                    We build it with you, from <Link className="bz-link-inline" to="/open-source">open-source software we contribute to</Link>.
                                </p>
                            </div>
                            <div className={styles.kinds}>
                                <span className={clsx("bz-label", styles.kindsLabel)}>For sites like these</span>
                                <ul className={styles.kindsList}>
                                    {SITE_KINDS.map((k) => (
                                        <li className={styles.kind} key={k.name}>
                                            <span className={styles.kindName}>{k.name}</span>
                                            <span className={styles.kindNote}>{k.note}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className={styles.parts}>
                            {PARTS.map((p, i) => (
                                <React.Fragment key={p.name}>
                                    {i > 0 && <ArrowIcon size={20} className={styles.partArrow} />}
                                    <div className={clsx(styles.part, p.layer && styles.partLayer)}>
                                        <span className={clsx("bz-label", styles.partTag)}>{p.tag}</span>
                                        <p className={styles.partName}>{p.name}</p>
                                        <p className={styles.partNote}>{p.note}</p>
                                    </div>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </section>

                {/* The problem */}
                <section className={clsx("bz-section bz-section--72 bz-rule", styles.onPanel)}>
                    <div className={clsx("bz-container", styles.block)}>
                        <span className="bz-eyebrow bz-eyebrow--accent">The problem</span>
                        <h2 className="bz-h2">
                            Buying the GPUs is the easy part.{" "}
                            <br className={styles.wideBreak} />
                            Making them earn is the hard part.
                        </h2>
                        <dl className={styles.problems}>
                            {PROBLEMS.map(([name, text]) => (
                                <div className={styles.problem} key={name}>
                                    <dt className={styles.problemName}>{name}</dt>
                                    <dd className={styles.problemText}>{text}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </section>

                {/* The work: the heading over the five stages, and the stage rail */}
                <section className="bz-section bz-section--72 bz-rule">
                    <div className={clsx("bz-container", styles.block)}>
                        <span className="bz-eyebrow bz-eyebrow--accent">The work</span>
                        <h2 className="bz-h2">Five stages, from installed pods to one fleet.</h2>
                        <p className={clsx("bz-lead", styles.lead)}>
                            We start once the pods are in place. Each stage ends with something you can check before the next one starts.
                        </p>
                        <ol className={styles.railList}>
                            {STAGES.map((s) => {
                                const { Icon, tone } = STAGE_MARKS[s.id]
                                return (
                                    <li className={styles.railItem} key={s.id}>
                                        <a className={styles.railCard} href={`#${s.id}`}>
                                            <span className={clsx(styles.railIcon, tone)}><Icon /></span>
                                            <span className={styles.railName}>{s.name}</span>
                                        </a>
                                    </li>
                                )
                            })}
                        </ol>
                    </div>
                </section>

                {/* The five stages in order, alternating backgrounds */}
                {STAGES.map((s, i) => (
                    <Stage stage={s} alt={i % 2 === 1} key={s.id} />
                ))}

                {/* What the fleet can sell */}
                <section className={clsx("bz-section bz-section--72 bz-rule", styles.onPanel)}>
                    <div className={clsx("bz-container", styles.block)}>
                        <span className="bz-eyebrow bz-eyebrow--accent">What you sell</span>
                        <h2 className="bz-h2">Services your customers can sign up for.</h2>
                        <p className={clsx("bz-lead", styles.lead)}>You price and sell them. We build what each one needs.</p>
                        <ul className={styles.services}>
                            {SERVICES.map(([name, text]) => (
                                <li className={styles.service} key={name}>
                                    <h3 className={styles.serviceName}>{name}</h3>
                                    <p className={styles.serviceText}>{text}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Closing: the free assessment */}
                <section className={clsx("bz-rule", styles.closing)}>
                    <div className="bz-container">
                        <div className={styles.closingCard}>
                            <div className={styles.closingText}>
                                <h2 className={styles.closingTitle}>Start with a free assessment of one site.</h2>
                                <p className={styles.closingNote}>
                                    Tell us where it is and what is installed. You get what the layer needs there, the risks we see and a plan, in writing.
                                </p>
                            </div>
                            <TalkToUs label={CTA} className={styles.closingButton} />
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    )
}
