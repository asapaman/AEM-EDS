import { createOptimizedPicture } from '../../scripts/aem.js';

function createButton(className, label, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.setAttribute('aria-label', label);
  button.addEventListener('click', onClick);
  return button;
}

/**
 * Photos with a line under each. Authored as rows of: photo | caption.
 * Clicking a photo opens it large, with previous and next.
 * @param {Element} block The gallery block element
 */
export default function decorate(block) {
  const photos = [...block.children].map((row) => ({
    img: row.querySelector('img'),
    caption: row.children[1]?.textContent.trim() || '',
  })).filter(({ img }) => img);

  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-label', 'Photo');
  const stage = document.createElement('div');
  stage.className = 'gallery-stage';
  const line = document.createElement('p');
  line.setAttribute('aria-live', 'polite');
  let current = 0;

  const show = (index) => {
    current = (index + photos.length) % photos.length;
    const { img, caption } = photos[current];
    stage.replaceChildren(createOptimizedPicture(img.src, img.alt, true, [{ width: '1600' }]));
    line.textContent = caption;
  };

  dialog.append(
    stage,
    line,
    createButton('gallery-previous', 'Previous photo', () => show(current - 1)),
    createButton('gallery-next', 'Next photo', () => show(current + 1)),
    createButton('gallery-close', 'Close', () => dialog.close()),
  );
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
  // a click on the dark area around the photo closes it
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target === stage) dialog.close();
  });

  const list = document.createElement('ul');
  photos.forEach(({ img, caption }, i) => {
    const item = document.createElement('li');
    const open = createButton('gallery-open', `Open photo: ${img.alt}`, () => {
      show(i);
      dialog.showModal();
    });
    open.append(createOptimizedPicture(img.src, img.alt, false, [{ media: '(min-width: 900px)', width: '1200' }, { width: '750' }]));
    const text = document.createElement('p');
    text.textContent = caption;
    item.append(open, text);
    list.append(item);
  });
  block.replaceChildren(list, dialog);
}
