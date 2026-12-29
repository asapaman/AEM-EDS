import { getMetadata } from './aem.js';

// describes a journal story to machines, using what the author typed in the metadata table
const heading = document.querySelector('main h1');
if (heading) {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: heading.textContent.trim(),
    description: getMetadata('description'),
    image: getMetadata('og:image') || undefined,
    datePublished: getMetadata('date') || undefined,
    author: { '@type': 'Person', name: 'Aman Kumar', url: 'https://www.kumaraman.in' },
  });
  document.head.append(script);
}
