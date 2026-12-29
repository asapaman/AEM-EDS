const SECONDS = 60;

/**
 * A button that starts one quiet minute.
 * Authored as two rows: the button label, then the line shown at the end.
 * @param {Element} block The quiet-minute block element
 */
export default function decorate(block) {
  const [label, ending] = [...block.children].map((row) => row.textContent.trim());

  const lamp = document.createElement('div');
  lamp.className = 'quiet-minute-lamp';
  lamp.setAttribute('aria-hidden', 'true');

  const status = document.createElement('p');
  status.className = 'quiet-minute-status';
  status.setAttribute('role', 'status');

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'button secondary';
  button.textContent = label || 'Start the minute';

  let timer;
  const stop = (message) => {
    clearTimeout(timer);
    timer = undefined;
    block.classList.remove('is-running');
    button.textContent = label || 'Start the minute';
    status.textContent = message;
  };

  button.addEventListener('click', () => {
    if (timer) {
      stop('');
      return;
    }
    block.classList.add('is-running');
    button.textContent = 'Stop';
    status.textContent = 'The minute has started.';
    timer = setTimeout(() => stop(ending || 'That was a minute.'), SECONDS * 1000);
  });

  block.replaceChildren(lamp, status, button);
}
