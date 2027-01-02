// A rehype plugin of the WattPlane docs only: puts every diagram of a page (a ```mermaid block)
// inside <div class="wp-diagram" tabindex="0" role="region" aria-label="...">. A wide diagram
// shrinks to the page down to three quarters of its own size, so that its words stay readable,
// and one wider than that scrolls sideways inside the box (src/theme/Mermaid,
// src/css/wattplane-docs.css), which a keyboard can reach and scroll. The box's name says what it
// holds: the heading it is under, as in "The services: diagram". CommonJS, as
// docusaurus.config.js requires it.
const text = (node) => (node.type === 'text' ? node.value : (node.children || []).map(text).join(''));

module.exports = function wrapDiagrams() {
  return (tree) => {
    let heading = '';
    const names = new Set();
    const unique = (name) => {
      let found = name;
      for (let count = 2; names.has(found); count++) found = `${name} (${count})`;
      names.add(found);
      return found;
    };
    const wrap = (node) => {
      if (!Array.isArray(node.children)) return;
      node.children = node.children.map((child) => {
        if (child.type === 'element' && /^h[1-6]$/.test(child.tagName)) heading = text(child).replace(/\s+/g, ' ').trim();
        if (child.type === 'element' && child.tagName === 'mermaid') {
          return {
            type: 'element',
            tagName: 'div',
            properties: {className: ['wp-diagram'], tabIndex: 0, role: 'region', ariaLabel: unique(heading ? `${heading}: diagram` : 'Diagram')},
            children: [child],
          };
        }
        wrap(child);
        return child;
      });
    };
    wrap(tree);
  };
};
