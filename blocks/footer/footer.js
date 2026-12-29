import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  // load footer as fragment
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);

  // decorate footer DOM
  block.textContent = '';
  const footer = document.createElement('div');
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  // first section: the café's name; last section: small print; everything between: link groups
  [...footer.children].forEach((section) => {
    if (!section.textContent.trim()) section.remove();
  });
  const sections = [...footer.children];
  const links = document.createElement('nav');
  links.className = 'footer-links';
  links.setAttribute('aria-label', 'Footer');
  sections.forEach((section, i) => {
    if (i === 0) section.classList.add('footer-brand');
    else if (i === sections.length - 1) section.classList.add('footer-legal');
    else links.append(section);
  });
  if (links.children.length) sections[0].after(links);

  block.append(footer);
}
