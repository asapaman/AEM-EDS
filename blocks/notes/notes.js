/**
 * Handwritten notes. Authored as rows of: note | who or where it was left.
 * @param {Element} block The notes block element
 */
export default function decorate(block) {
  const list = document.createElement('ul');
  [...block.children].forEach((row) => {
    const [note, from] = row.children;
    if (!note || !note.textContent.trim()) return;
    const item = document.createElement('li');
    const quote = document.createElement('blockquote');
    quote.append(...note.childNodes);
    // tells browsers and screen readers when a note is in Hindi
    if (/[\u0900-\u097F]/.test(quote.textContent)) quote.lang = 'hi';
    item.append(quote);
    if (from && from.textContent.trim()) {
      from.className = 'notes-from';
      item.append(from);
    }
    list.append(item);
  });
  block.replaceChildren(list);
}
