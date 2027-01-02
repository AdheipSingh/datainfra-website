// The sidebar of the WattPlane docs (/wattplane/docs). It is built from wattplane-docs.map.json,
// the same list the docs home and scripts/fetch-wattplane-docs.mjs read, so they cannot disagree.
// A group's name is a label, not a link. CommonJS, as Docusaurus 2 reads the sidebars file.
const map = require('./wattplane-docs.map.json');

function item(page) {
  if (page.under) {
    return {
      type: 'category',
      label: page.label,
      link: {type: 'doc', id: page.id},
      collapsible: false,
      items: page.under.map(item),
    };
  }
  return {type: 'doc', id: page.id, label: page.label};
}

module.exports = {
  wattplane: map.groups.map((group) => ({
    type: 'category',
    label: group.label,
    collapsible: false,
    items: group.pages.map(item),
  })),
};
