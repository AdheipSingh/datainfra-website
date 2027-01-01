import React, {Suspense, lazy} from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';

// Wraps the theme's diagram (@docusaurus/theme-mermaid). The theme's own component imports
// Mermaid itself, about 900 KB, and MDX puts that component on every page written in Markdown,
// blog posts too. Here the diagram, and Mermaid with it, is loaded only where a diagram is drawn:
// in the browser (the theme draws none on the server either), when the page has one. Until it
// is drawn, an empty box keeps some of its space, so the page moves less when it comes.
const Diagram = lazy(() => import('./Diagram'));

export default function Mermaid(props) {
  const waiting = <div className="docusaurus-mermaid-container" style={{minHeight: 240}} />;
  return (
    <BrowserOnly fallback={waiting}>
      {() => (
        <Suspense fallback={waiting}>
          <Diagram {...props} />
        </Suspense>
      )}
    </BrowserOnly>
  );
}
