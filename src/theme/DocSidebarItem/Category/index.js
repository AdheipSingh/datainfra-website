import React from 'react';
import clsx from 'clsx';
import Category from '@theme-original/DocSidebarItem/Category';
import {ThemeClassNames} from '@docusaurus/theme-common';
import {useDocsVersion} from '@docusaurus/theme-common/internal';
import DocSidebarItems from '@theme/DocSidebarItems';

// Wraps the theme's sidebar category. On the WattPlane docs a group of the sidebar (a category at
// the first level, with no page of its own, that never folds: sidebarsWattplane.js) is a heading
// over its pages, not a link. The theme writes its name as an <a> with a click handler and no
// address, which Chrome gives to screen readers as a link. Here the name is plain text, hidden
// from screen readers, and the list of the group's pages carries it as its name, so a screen
// reader says "Start here, list, 2 items" once, as the name is written, not in the capitals the
// CSS draws (a reader may spell out "USE"). Every other category, and every category of another
// docs plugin, is the theme's.
export default function CategoryWrapper(props) {
  const {pluginId} = useDocsVersion();
  const {item, level, activePath, onItemClick} = props;
  if (pluginId !== 'wattplane' || level !== 1 || item.href || item.collapsible) {
    return <Category {...props} />;
  }
  return (
    <li
      className={clsx(
        ThemeClassNames.docs.docSidebarItemCategory,
        ThemeClassNames.docs.docSidebarItemCategoryLevel(level),
        'menu__list-item',
        item.className,
      )}>
      <div className="wp-sidebar-group" aria-hidden="true">
        {item.label}
      </div>
      <ul className="menu__list" aria-label={item.label}>
        <DocSidebarItems items={item.items} onItemClick={onItemClick} activePath={activePath} level={level + 1} />
      </ul>
    </li>
  );
}
