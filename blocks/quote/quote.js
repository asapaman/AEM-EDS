/**
 * One large line worth stopping for. Authored as: quote | who said it (optional).
 * @param {Element} block The quote block element
 */
export default function decorate(block) {
  const [text, source] = block.firstElementChild.children;
  const figure = document.createElement('figure');
  const quote = document.createElement('blockquote');
  quote.append(...text.childNodes);
  figure.append(quote);
  if (source && source.textContent.trim()) {
    const caption = document.createElement('figcaption');
    caption.append(...source.childNodes);
    figure.append(caption);
  }
  block.replaceChildren(figure);
}
