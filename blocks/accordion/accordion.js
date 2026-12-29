/**
 * Questions that open to show their answer. Authored as rows of: question | answer.
 * Uses the browser's own details element, so keyboard and find-in-page work.
 * @param {Element} block The accordion block element
 */
export default function decorate(block) {
  [...block.children].forEach((row) => {
    const [question, answer] = row.children;
    if (!answer) return;
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = question.textContent.trim();
    answer.className = 'accordion-answer';
    details.append(summary, answer);
    row.replaceWith(details);
  });
}
