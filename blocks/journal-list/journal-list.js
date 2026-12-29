import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Stories listed in the site's index, which EDS updates each time one is published.
 */
async function getFromIndex() {
  try {
    const response = await fetch('/query-index.json');
    if (!response.ok) return [];
    const { data } = await response.json();
    return data.filter(({ path }) => path.startsWith('/journal/'));
  } catch (e) {
    return [];
  }
}

/**
 * Reads the same details from a story's own page, for stories that aren't in the index yet,
 * such as ones that are only on preview.
 */
async function getFromPage(path) {
  try {
    const response = await fetch(path);
    if (!response.ok) return null;
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const meta = (name) => page.querySelector(`meta[name="${name}"], meta[property="${name}"]`)?.content || '';
    return {
      path,
      title: page.title,
      description: meta('description'),
      image: meta('og:image'),
      date: meta('date'),
      text: page.querySelector('main')?.textContent || '',
    };
  } catch (e) {
    return null;
  }
}

function createStory({
  path, title, description, image, date,
}) {
  const item = document.createElement('li');
  if (image) item.append(createOptimizedPicture(image, '', false, [{ width: '750' }]));
  const body = document.createElement('div');
  const heading = document.createElement('h3');
  const link = document.createElement('a');
  link.href = path;
  [link.textContent] = title.split(' | ');
  heading.append(link);
  body.append(heading);
  if (description) {
    const text = document.createElement('p');
    text.textContent = description;
    body.append(text);
  }
  const day = new Date(`${date}T00:00:00`);
  if (!Number.isNaN(day.getTime())) {
    const time = document.createElement('time');
    time.dateTime = date;
    time.textContent = day.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    body.append(time);
  }
  item.append(body);
  return item;
}

function createSearch(stories, list) {
  const label = document.createElement('label');
  label.textContent = 'Search the journal';
  const input = document.createElement('input');
  input.type = 'search';
  input.autocomplete = 'off';
  label.append(input);
  const status = document.createElement('p');
  status.className = 'journal-list-status';
  status.setAttribute('role', 'status');

  input.addEventListener('input', () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    stories.forEach(({ title, description, text }, i) => {
      const all = `${title} ${description} ${text}`.toLowerCase();
      const match = words.every((word) => all.includes(word));
      list.children[i].hidden = !match;
      if (match) count += 1;
    });
    if (!words.length) status.textContent = '';
    else if (!count) status.textContent = 'No story has that word yet. Try "rain" or "chair".';
    else status.textContent = count === 1 ? '1 story' : `${count} stories`;
  });
  return [label, status];
}

/**
 * The journal, newest first. Authored as one link per row.
 * Stories in the site index are added by themselves, so the links are only a starting list.
 * The "latest" variant shows three stories and no search.
 * @param {Element} block The journal-list block element
 */
export default async function decorate(block) {
  const links = [...block.querySelectorAll('a[href]')].map((a) => new URL(a.href).pathname);
  const indexed = await getFromIndex();
  const missing = links.filter((path) => !indexed.some((story) => story.path === path));
  const fromPages = await Promise.all(missing.map(getFromPage));
  let stories = [...indexed, ...fromPages.filter(Boolean)]
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
  // if nothing could be read, the authored links stay as they are
  if (!stories.length) return;

  const isLatest = block.classList.contains('latest');
  if (isLatest) stories = stories.slice(0, 3);
  const list = document.createElement('ul');
  list.append(...stories.map(createStory));
  block.replaceChildren(...(isLatest ? [] : createSearch(stories, list)), list);
}
