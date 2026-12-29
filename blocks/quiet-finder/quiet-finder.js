/**
 * "What kind of quiet do you need?" Each answer shows a corner, a drink and a story.
 * Authored as rows of: answer | photo | what to suggest.
 * @param {Element} block The quiet-finder block element
 */
export default function decorate(block) {
  const choices = document.createElement('div');
  choices.className = 'quiet-finder-choices';
  choices.setAttribute('role', 'group');
  choices.setAttribute('aria-label', 'What kind of quiet do you need?');
  const results = document.createElement('div');
  results.setAttribute('aria-live', 'polite');

  [...block.children].forEach((row, i) => {
    const [answer, photo, suggestion] = row.children;
    if (!suggestion) return;
    photo.className = 'quiet-finder-photo';
    suggestion.className = 'quiet-finder-suggestion';
    row.className = 'quiet-finder-result';
    row.replaceChildren(photo, suggestion);
    row.hidden = i > 0;

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = answer.textContent.trim();
    button.setAttribute('aria-pressed', i === 0);
    button.addEventListener('click', () => {
      [...choices.children].forEach((b) => b.setAttribute('aria-pressed', b === button));
      [...results.children].forEach((r) => { r.hidden = r !== row; });
    });
    choices.append(button);
    results.append(row);
  });
  block.replaceChildren(choices, results);
}
