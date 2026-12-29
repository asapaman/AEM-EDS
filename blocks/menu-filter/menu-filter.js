/**
 * Buttons that shorten the menu. Authored as one label per row.
 * The first label shows everything. Any other label matches either a section
 * heading ("Coffee") or a label typed in a price-list row ("Bestseller").
 * @param {Element} block The menu-filter block element
 */
export default function decorate(block) {
  const labels = [...block.children].map((row) => row.textContent.trim()).filter(Boolean);
  const group = document.createElement('div');
  group.className = 'menu-filter-buttons';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', 'Filter the menu');

  const status = document.createElement('p');
  status.className = 'menu-filter-status';
  status.setAttribute('role', 'status');

  const show = (label, isAll) => {
    const wanted = label.toLowerCase();
    let count = 0;
    document.querySelectorAll('main .price-list-container').forEach((section) => {
      const heading = section.querySelector('h2')?.textContent.trim().toLowerCase();
      let found = 0;
      section.querySelectorAll('.price-list li').forEach((item) => {
        const tags = (item.dataset.tags || '').split('|');
        const match = isAll || heading === wanted || tags.includes(wanted);
        item.hidden = !match;
        if (match) found += 1;
      });
      section.hidden = !found;
      count += found;
    });
    status.textContent = isAll ? '' : `${label}: ${count} ${count === 1 ? 'thing' : 'things'}`;
  };

  labels.forEach((label, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-pressed', i === 0);
    button.addEventListener('click', () => {
      group.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === button));
      show(label, i === 0);
    });
    group.append(button);
  });
  block.replaceChildren(group, status);
}
