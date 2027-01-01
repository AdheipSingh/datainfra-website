import React from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import map from '@site/wattplane-docs.map.json';
import styles from './DocsHome.module.css';

const to = (id) => `${map.route}/${id}`;

// One icon for each card and each group. Each group's icon is drawn in a color of its own, one of
// the site's tones (bz-tone--* in src/css/custom.css); the two cards take the accent.
const icons = {
  'quick-start': <path d="M7 5l11 7-11 7V5z" />,
  concepts: (
    <>
      <path d="M12 3l9 5-9 5-9-5 9-5z" />
      <path d="M3 12.5l9 5 9-5" />
      <path d="M3 17l9 5 9-5" />
    </>
  ),
  sites: (
    <>
      <path d="M12 21s7-6.1 7-11a7 7 0 10-14 0c0 4.9 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  real: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
  use: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
      <path d="M7 14h6" />
    </>
  ),
  reference: (
    <>
      <path d="M5 4h13a1 1 0 011 1v15H7a2 2 0 01-2-2V4z" />
      <path d="M5 18a2 2 0 012-2h12" />
    </>
  ),
};

const tones = {
  sites: 'bz-tone--amber',
  real: 'bz-tone--green',
  use: 'bz-tone--violet',
  reference: 'bz-tone--blue',
};

function Icon({name, size, stroke}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

function flat(pages) {
  return pages.flatMap((page) => [page, ...(page.under ? flat(page.under) : [])]);
}

// The docs home of WattPlane (/wattplane/docs). Every name and line on it comes from
// wattplane-docs.map.json, the list the sidebar is built from.
export default function DocsHome() {
  const [start, ...groups] = map.groups;
  return (
    <div className={styles.home}>
      {/* A div, not a <header>: the theme removes the top margin of whatever follows a <header> in a docs page. */}
      <div className={styles.head}>
        <h1 className={styles.title}>WattPlane docs</h1>
        <p className={styles.lead}>
          WattPlane is open-source power management for NVIDIA GPUs on Kubernetes, built for distributed compute at energy sites. These pages say how to run it at each kind of site.
        </p>
      </div>

      <div className={styles.cards}>
        {start.pages.map((page) => (
          <Link key={page.id} to={to(page.id)} className={styles.card}>
            <span className={clsx(styles.cardIcon, 'bz-tone--blue')}>
              <Icon name={page.id} size={22} stroke={1.8} />
            </span>
            <span className={styles.cardText}>
              <span className={styles.cardTitle}>{page.label}</span>
              <span className={styles.cardAbout}>{page.about}</span>
            </span>
          </Link>
        ))}
      </div>

      <div className={styles.groups}>
        {groups.map((group) => (
          <section key={group.key} className={styles.group}>
            <div className={styles.groupHead}>
              <span className={clsx(styles.groupIcon, tones[group.key])}>
                <Icon name={group.key} size={16} stroke={2} />
              </span>
              <h2 className={styles.groupTitle}>{group.label}</h2>
            </div>
            {flat(group.pages).map((page) => (
              <Link key={page.id} to={to(page.id)} className={styles.row}>
                <span className={styles.rowTitle}>{page.label}</span>
                <span className={styles.rowAbout}>{page.about}</span>
              </Link>
            ))}
          </section>
        ))}
      </div>

      <div className={styles.help}>
        <p>WattPlane is built by BaaZ. If you want help putting it on your site, talk to us.</p>
        <Link to={map.contactPage} className="bz-btn bz-btn--ghost bz-btn--sm">
          Talk to us
        </Link>
      </div>
    </div>
  );
}
