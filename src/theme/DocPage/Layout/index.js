/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
import React, {useState} from 'react';
import clsx from 'clsx';
import {useDocsSidebar, useDocsVersion} from '@docusaurus/theme-common/internal';
import Layout from '@theme/Layout';
import BackToTopButton from '@theme/BackToTopButton';
import DocPageLayoutSidebar from '@theme/DocPage/Layout/Sidebar';
import DocPageLayoutMain from '@theme/DocPage/Layout/Main';
import {Navbar} from '@site/src/components/Layout';
import DocsBar from '@site/src/wattplane/DocsBar';
import styles from './styles.module.css';

// Swizzled (ejected) from @docusaurus/theme-classic 2.4.1 DocPage/Layout, the way
// src/theme/BlogLayout was. The theme's layout renders no menu of the site's own, so this renders
// the site's <Navbar />, then, on the WattPlane docs (/wattplane/docs), the WattPlane docs bar
// (src/wattplane/DocsBar), then the docs as the theme lays them out. The site's footer comes
// through src/theme/Footer. The rest is the theme's own.
// On the WattPlane docs the docs bar and the docs sit in .wp-docs, and the docs in .wp-docs-page,
// which src/css/wattplane-docs.css styles.
export default function DocPageLayout({children}) {
  const sidebar = useDocsSidebar();
  const isWattplane = useDocsVersion().pluginId === 'wattplane';
  const [hiddenSidebarContainer, setHiddenSidebarContainer] = useState(false);
  return (
    <Layout wrapperClassName={styles.docsWrapper}>
      <Navbar />
      <BackToTopButton />
      <div className={clsx(styles.docsArea, isWattplane && 'wp-docs')}>
        {isWattplane && (
          <nav aria-label="WattPlane docs">
            <DocsBar />
          </nav>
        )}
        <div className={clsx(styles.docPage, isWattplane && 'wp-docs-page')}>
          {sidebar && (
            <DocPageLayoutSidebar
              sidebar={sidebar.items}
              hiddenSidebarContainer={hiddenSidebarContainer}
              setHiddenSidebarContainer={setHiddenSidebarContainer}
            />
          )}
          <DocPageLayoutMain hiddenSidebarContainer={hiddenSidebarContainer}>
            {children}
          </DocPageLayoutMain>
        </div>
      </div>
    </Layout>
  );
}
