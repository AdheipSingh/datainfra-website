// A rehype plugin of the WattPlane docs only: puts every table of a page inside
// <div class="wp-table" tabindex="0">, so that a table wider than the page scrolls sideways inside
// its box and does not push the page wider than the screen. The box can be reached and scrolled
// with a keyboard, as the theme's code blocks can. CommonJS, as docusaurus.config.js requires it.
module.exports = function wrapTables() {
  const wrap = (node) => {
    if (!Array.isArray(node.children)) return;
    node.children = node.children.map((child) => {
      if (child.type === 'element' && child.tagName === 'table') {
        return {type: 'element', tagName: 'div', properties: {className: ['wp-table'], tabIndex: 0}, children: [child]};
      }
      wrap(child);
      return child;
    });
  };
  return (tree) => wrap(tree);
};
