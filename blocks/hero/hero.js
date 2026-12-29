/**
 * Puts each sentence of the heading on its own line and colours its full stop,
 * as in "Escape the Noise. Find Your Ekant."
 * @param {Element} block The hero block element
 */
export default function decorate(block) {
  const heading = block.querySelector('h1');
  if (!heading || heading.children.length) return;
  const sentences = heading.textContent.trim().split(/(?<=\.)\s+/);
  heading.textContent = '';
  sentences.forEach((sentence, i) => {
    const line = document.createElement('span');
    line.className = 'hero-line';
    if (sentence.endsWith('.')) {
      const stop = document.createElement('span');
      stop.className = 'hero-stop';
      stop.textContent = '.';
      line.append(sentence.slice(0, -1), stop);
    } else line.append(sentence);
    if (i) heading.append(' ');
    heading.append(line);
  });
}
