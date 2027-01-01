import React, {useEffect, useRef} from 'react';
import Mermaid from '@theme-original/Mermaid';

// The theme's diagram (see index.js), and the width it is drawn at. docusaurus.config.js has
// Mermaid draw a diagram at its own size (useMaxWidth: false); that width goes to the drawing as
// --wp-diagram-width, so that src/css/wattplane-docs.css can let a wide diagram shrink to the
// page, down to three quarters of it, before it scrolls.
export default function Diagram(props) {
  const box = useRef(null);
  useEffect(() => {
    const svg = box.current?.querySelector('svg');
    const width = svg && (parseFloat(svg.getAttribute('width')) || svg.viewBox?.baseVal?.width);
    if (width) svg.style.setProperty('--wp-diagram-width', `${width}px`);
  });
  return (
    <div ref={box} className="wp-mermaid">
      <Mermaid {...props} />
    </div>
  );
}
