import { createOptimizedPicture } from '../../scripts/aem.js';

const DIETS = { veg: 'Vegetarian', vegan: 'Vegan', egg: 'Contains egg' };

/**
 * Turns "Veg, Bestseller" into a food mark beside the name and small labels under it.
 * The words are also kept on the item, so the menu-filter block can find them.
 */
function addTags(item, name, text) {
  const tags = text.split(',').map((tag) => tag.trim()).filter(Boolean);
  item.dataset.tags = tags.join('|').toLowerCase();
  const diet = tags.find((tag) => DIETS[tag.toLowerCase()]);
  if (diet) {
    const mark = document.createElement('span');
    mark.className = `price-list-mark ${diet.toLowerCase()}`;
    mark.setAttribute('role', 'img');
    mark.setAttribute('aria-label', DIETS[diet.toLowerCase()]);
    mark.title = DIETS[diet.toLowerCase()];
    (name.querySelector('p') || name).prepend(mark);
  }
  const labels = tags.filter((tag) => !['veg', 'egg'].includes(tag.toLowerCase()));
  if (!labels.length) return;
  const list = document.createElement('p');
  list.className = 'price-list-labels';
  labels.forEach((label, i) => {
    const span = document.createElement('span');
    span.textContent = label;
    if (i) list.append(' ');
    list.append(span);
  });
  item.append(list);
}

/**
 * A list with a name and description on the left and a short value on the right.
 * Authored as rows of: photo (optional) | name | description | price | labels (optional).
 * Labels are words with commas between them, such as "Veg, Bestseller".
 * @param {Element} block The price-list block element
 */
export default function decorate(block) {
  const list = document.createElement('ul');
  [...block.children].forEach((row) => {
    const item = document.createElement('li');
    const cells = [...row.children];
    const img = cells[0]?.querySelector('img');
    if (img) {
      cells.shift();
      item.append(createOptimizedPicture(img.src, img.alt, false, [{ width: '600' }]));
    }
    ['name', 'description', 'value'].forEach((part, i) => {
      const cell = cells[i];
      if (!cell || !cell.textContent.trim()) return;
      cell.className = `price-list-${part}`;
      item.append(cell);
    });
    if (!item.querySelector('.price-list-name')) return;
    if (cells[3]) addTags(item, cells[0], cells[3].textContent);
    list.append(item);
  });
  block.replaceChildren(list);
}
