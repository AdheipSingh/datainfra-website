import React from 'react';
import DocBreadcrumbs from '@theme-original/DocBreadcrumbs';
import MobileSidebarToggle from '@theme/Navbar/MobileSidebar/Toggle';
import {useDocsVersion} from '@docusaurus/theme-common/internal';

// Wraps the breadcrumbs. On a phone the theme keeps the docs sidebar in its menu, which it opens
// from a button in its own navbar. This site hides that navbar for a menu of its own, so on the
// WattPlane docs the theme's button stands at the start of the breadcrumbs instead. It shows on a
// phone only (Infima shows .navbar__toggle below 997px), and src/css/wattplane-docs.css lets the
// theme's menu show on these pages.
export default function DocBreadcrumbsWrapper(props) {
  const {pluginId} = useDocsVersion();
  if (pluginId !== 'wattplane') return <DocBreadcrumbs {...props} />;
  return (
    <div className="wp-crumbs">
      <MobileSidebarToggle />
      <DocBreadcrumbs {...props} />
    </div>
  );
}
