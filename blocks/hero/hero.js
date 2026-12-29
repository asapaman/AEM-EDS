/**
 * Colours the full stops in the heading, as in "Brew. Breathe. Belong."
 * @param {Element} block The hero block element
 */
export default function decorate(block) {
  const heading = block.querySelector('h1');
  if (!heading || heading.children.length) return;
  const parts = heading.textContent.trim().split('.');
  heading.textContent = '';
  parts.forEach((part, i) => {
    heading.append(part);
    if (i === parts.length - 1) return;
    const stop = document.createElement('span');
    stop.className = 'hero-stop';
    stop.textContent = '.';
    heading.append(stop);
  });
}
