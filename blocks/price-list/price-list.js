/**
 * A list with a name and description on the left and a short value on the right.
 * Authored as rows of: name | description | price (or time, or "Free").
 * @param {Element} block The price-list block element
 */
export default function decorate(block) {
  const list = document.createElement('ul');
  [...block.children].forEach((row) => {
    const item = document.createElement('li');
    const cells = [...row.children];
    ['name', 'description', 'value'].forEach((part, i) => {
      const cell = cells[i];
      if (!cell || !cell.textContent.trim()) return;
      cell.className = `price-list-${part}`;
      item.append(cell);
    });
    if (item.children.length) list.append(item);
  });
  block.replaceChildren(list);
}
