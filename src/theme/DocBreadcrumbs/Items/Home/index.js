import React from 'react';
import Home from '@theme-original/DocBreadcrumbs/Items/Home';
import Link from '@docusaurus/Link';
import {useDocsVersion} from '@docusaurus/theme-common/internal';
import map from '@site/wattplane-docs.map.json';

// Wraps the first breadcrumb. On the WattPlane docs it reads "Docs" and leads to the docs home,
// not to the site's home page.
export default function HomeWrapper(props) {
  const {pluginId} = useDocsVersion();
  if (pluginId !== 'wattplane') return <Home {...props} />;
  return (
    <li className="breadcrumbs__item">
      <Link className="breadcrumbs__link" to={map.route}>
        Docs
      </Link>
    </li>
  );
}
