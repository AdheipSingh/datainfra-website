// A rehype plugin of the WattPlane docs only: puts every diagram of a page (a ```mermaid block)
// inside <div class="wp-diagram" tabindex="0">. A diagram keeps its own size, so that its words
// stay readable, and one wider than the page scrolls sideways inside that box, which a keyboard
// can reach and scroll (src/css/wattplane-docs.css). CommonJS, as docusaurus.config.js requires it.
module.exports = function wrapDiagrams() {
  const wrap = (node) => {
    if (!Array.isArray(node.children)) return;
    node.children = node.children.map((child) => {
      if (child.type === 'element' && child.tagName === 'mermaid') {
        return {type: 'element', tagName: 'div', properties: {className: ['wp-diagram'], tabIndex: 0}, children: [child]};
      }
      wrap(child);
      return child;
    });
  };
  return (tree) => wrap(tree);
};
