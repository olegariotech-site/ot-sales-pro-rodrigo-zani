import {profile, publication, theme} from '../../assets/js/config.js';
import {authorizedNavigation, connectChannels} from '../../assets/js/data/contacts.js';
import {esc} from './ui.js';

const csp = "default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'";
export const officialUrl = path => new URL(path, publication.publicUrl).href;

function socialTags(title, description, canonical) {
  return `<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(canonical)}"><meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}">`;
}

export function pageHead({title, description, path, metadata, icons, assets = '/', allowIndex = true, extra = ''}) {
  const canonical = officialUrl(path);
  const robots = publication.indexable && allowIndex ? 'index, follow' : 'noindex, nofollow';
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="${robots}"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="${csp}"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="${theme.carbon}"><link rel="canonical" href="${esc(canonical)}">${icons}${metadata || socialTags(title, description, canonical)}${extra}<link rel="stylesheet" href="${assets}assets/css/styles.css"></head>`;
}

export function profileStructuredData() {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: officialUrl('/'),
    sameAs: Object.values(connectChannels).filter(channel =>
      channel.id !== 'whatsapp' && authorizedNavigation(channel)).map(channel => channel.url),
  };
  return `<script type="application/ld+json">${JSON.stringify(person).replaceAll('<', '\\u003c')}</script>`;
}
