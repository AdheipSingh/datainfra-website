import React from 'react';
import Metadata from '@theme-original/DocItem/Metadata';
import {PageMetadata} from '@docusaurus/theme-common';
import {useDoc, useDocsVersion} from '@docusaurus/theme-common/internal';

// Wraps the theme's page metadata. On the WattPlane docs a page's title reads
// "<page> | WattPlane docs | BaaZ", so a tab or a search result called "Install" says what it
// installs. The docs home keeps its own title, "WattPlane docs | BaaZ".
export default function MetadataWrapper(props) {
  const {pluginId} = useDocsVersion();
  const {metadata, frontMatter} = useDoc();
  const isHome = frontMatter.slug === '/';
  return (
    <>
      <Metadata {...props} />
      {pluginId === 'wattplane' && !isHome && <PageMetadata title={`${metadata.title} | WattPlane docs`} />}
    </>
  );
}
