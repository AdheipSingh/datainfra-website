/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
import React, {useEffect, useLayoutEffect, useRef} from 'react';
import clsx from 'clsx';
import {ThemeClassNames} from '@docusaurus/theme-common';
import {
  useDocsSidebar,
  useDocsVersion,
  useHomePageRoute,
  useNavbarMobileSidebar,
  useSidebarBreadcrumbs,
} from '@docusaurus/theme-common/internal';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import IconMenu from '@theme/Icon/Menu';
import HomeBreadcrumbItem from '@theme/DocBreadcrumbs/Items/Home';
import styles from './styles.module.css';

// Swizzled (ejected) from @docusaurus/theme-classic 2.4.1 DocBreadcrumbs. Two changes:
// - The breadcrumbs carry no microdata. src/theme/Root.js writes the breadcrumb data of every page
//   of the WattPlane docs as JSON-LD, with the steps these breadcrumbs leave out (Home, WattPlane).
// - On a phone the theme keeps the docs sidebar in its menu, which it opens from a button in its
//   own navbar. This site hides that navbar for a menu of its own, so on a page of the WattPlane
//   docs with a sidebar the button stands at the start of the breadcrumbs instead (DocsMenuButton).
//   It shows on a phone only (Infima shows .navbar__toggle below 997px), and
//   src/css/wattplane-docs.css lets the theme's menu show on these pages.

// When a page is chosen in the menu, the next page's button takes the focus back: set as the
// button leaves with the focus on it, read as the next one comes, in the same render.
let focusReturned = 0;

// The theme's menu is in its navbar, at the top of the page, far from this button. So when the
// menu opens, the focus moves into it (to the current page, or the close button), Tab and
// Shift+Tab stay in it, and Escape closes it. When it closes, the focus comes back to the button.
function DocsMenuButton() {
  const {shown, toggle} = useNavbarMobileSidebar();
  const button = useRef(null);
  const wasShown = useRef(false);

  useEffect(() => {
    const returned = Date.now() - focusReturned < 1000;
    focusReturned = 0;
    if (!returned) return undefined;
    // After the theme has put the focus at the start of the new page.
    const frame = requestAnimationFrame(() => button.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, []);
  useLayoutEffect(() => {
    const element = button.current;
    return () => {
      if (document.activeElement === element) focusReturned = Date.now();
    };
  }, []);

  useEffect(() => {
    if (!shown) {
      if (wasShown.current) button.current?.focus();
      wasShown.current = false;
      return undefined;
    }
    wasShown.current = true;
    const menu = () => document.querySelector('.navbar-sidebar');
    const focusable = () =>
      [...(menu()?.querySelectorAll('a[href], button:not([disabled])') ?? [])].filter(
        (element) => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden',
      );
    // The menu slides in; it takes the focus once it is visible.
    let frame;
    let tries = 0;
    const focusIn = () => {
      const target = menu()?.querySelector('a.menu__link[aria-current="page"]') ?? menu()?.querySelector('.navbar-sidebar__close');
      target?.focus();
      if (target && document.activeElement !== target && tries++ < 30) frame = requestAnimationFrame(focusIn);
    };
    frame = requestAnimationFrame(focusIn);
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        toggle();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = menu()?.contains(document.activeElement);
      if (!inside || document.activeElement === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [shown, toggle]);

  return (
    <button
      ref={button}
      onClick={toggle}
      aria-label="Docs menu"
      aria-expanded={shown}
      className="navbar__toggle clean-btn"
      type="button">
      <IconMenu />
    </button>
  );
}

// TODO move to design system folder
function BreadcrumbsItemLink({children, href, isLast}) {
  const className = 'breadcrumbs__link';
  if (isLast) {
    return <span className={className}>{children}</span>;
  }
  return href ? (
    <Link className={className} href={href}>
      <span>{children}</span>
    </Link>
  ) : (
    <span className={className}>{children}</span>
  );
}
// TODO move to design system folder
function BreadcrumbsItem({children, active}) {
  return (
    <li
      className={clsx('breadcrumbs__item', {
        'breadcrumbs__item--active': active,
      })}>
      {children}
    </li>
  );
}
export default function DocBreadcrumbs() {
  const breadcrumbs = useSidebarBreadcrumbs();
  const homePageRoute = useHomePageRoute();
  const sidebar = useDocsSidebar();
  const isWattplane = useDocsVersion().pluginId === 'wattplane';
  if (!breadcrumbs) {
    return null;
  }
  const trail = (
    <nav
      className={clsx(
        ThemeClassNames.docs.docBreadcrumbs,
        styles.breadcrumbsContainer,
      )}
      aria-label={translate({
        id: 'theme.docs.breadcrumbs.navAriaLabel',
        message: 'Breadcrumbs',
        description: 'The ARIA label for the breadcrumbs',
      })}>
      <ul className="breadcrumbs">
        {homePageRoute && <HomeBreadcrumbItem />}
        {breadcrumbs.map((item, idx) => {
          const isLast = idx === breadcrumbs.length - 1;
          return (
            <BreadcrumbsItem key={idx} active={isLast}>
              <BreadcrumbsItemLink href={item.href} isLast={isLast}>
                {item.label}
              </BreadcrumbsItemLink>
            </BreadcrumbsItem>
          );
        })}
      </ul>
    </nav>
  );
  if (!isWattplane || !sidebar) return trail;
  return (
    <div className="wp-crumbs">
      <DocsMenuButton />
      {trail}
    </div>
  );
}
