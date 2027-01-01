import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useLocation} from '@docusaurus/router';
import ThemedImage from '@theme/ThemedImage';
import clsx from 'clsx';
import map from '@site/wattplane-docs.map.json';
import styles from './DocsBar.module.css';

const GITHUB_ICON = (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

// The bar under the site's menu on every page of the WattPlane docs and on
// /wattplane: the WattPlane logo, "Docs", the release the docs belong to
// (wattplane-docs.ref) and the repository. On /wattplane, `overview` adds
// "Overview" before "Docs" as the current item; on the docs, "Docs" is,
// and it is the current page (aria-current) on the docs home. It is a nav
// landmark, so its links are not outside every landmark.
export default function DocsBar({overview = false}) {
  const {siteConfig} = useDocusaurusContext();
  const release = siteConfig.customFields?.wattplaneDocsRef;
  const atDocsHome = useLocation().pathname.replace(/\/$/, '') === map.route;
  const logo = {
    light: useBaseUrl('/img/wattplane/logo-light.svg'),
    dark: useBaseUrl('/img/wattplane/logo-dark.svg'),
  };
  return (
    <nav className={styles.bar} aria-label="WattPlane">
      <div className={styles.inner}>
        <div className={styles.left}>
          <Link to={map.productPage} className={styles.logo}>
            <ThemedImage alt="WattPlane" sources={logo} height="20" />
          </Link>
          <span className={styles.rule} aria-hidden="true" />
          {overview && (
            <Link to={map.productPage} className={clsx(styles.item, styles.current)} aria-current="page">
              Overview
            </Link>
          )}
          <Link
            to={map.route}
            className={clsx(styles.item, !overview && styles.current)}
            aria-current={atDocsHome ? 'page' : undefined}>
            Docs
          </Link>
        </div>
        <div className={styles.right}>
          {release && <span className={styles.release}>{release}</span>}
          <Link href={`https://github.com/${map.repo}`} className={styles.github}>
            {GITHUB_ICON}
            GitHub
          </Link>
        </div>
      </div>
    </nav>
  );
}
