// A rehype plugin of the WattPlane docs only: puts every table of a page inside
// <div class="wp-table" tabindex="0" role="region" aria-label="...">, so that a table wider than
// the page scrolls sideways inside its box and does not push the page wider than the screen. The
// box can be reached and scrolled with a keyboard, as the theme's code blocks can, and its name
// says what it holds: the heading it is under and the table's column names, as in
// "The services: table of Service, Runs as, What it does". CommonJS, as docusaurus.config.js
// requires it.
const text = (node) => (node.type === 'text' ? node.value : (node.children || []).map(text).join(''));
const words = (node) => text(node).replace(/\s+/g, ' ').trim();

module.exports = function wrapTables() {
  return (tree) => {
    let heading = '';
    const names = new Set();
    // A name used once on the page: a second table under the same heading, with the same
    // columns, is told apart by a number.
    const unique = (name) => {
      let found = name;
      for (let count = 2; names.has(found); count++) found = `${name} (${count})`;
      names.add(found);
      return found;
    };
    const wrap = (node) => {
      if (!Array.isArray(node.children)) return;
      node.children = node.children.map((child) => {
        if (child.type === 'element' && /^h[1-6]$/.test(child.tagName)) heading = words(child);
        if (child.type === 'element' && child.tagName === 'table') {
          const columns = [];
          const walk = (cell) => {
            if (cell.type === 'element' && cell.tagName === 'th') columns.push(words(cell));
            else if (!(cell.type === 'element' && cell.tagName === 'tbody')) (cell.children || []).forEach(walk);
          };
          walk(child);
          const of = columns.filter(Boolean).join(', ');
          const name = [heading, of ? `table of ${of}` : 'table'].filter(Boolean).join(': ');
          return {
            type: 'element',
            tagName: 'div',
            properties: {className: ['wp-table'], tabIndex: 0, role: 'region', ariaLabel: unique(name)},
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
