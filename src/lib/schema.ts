import { site, routes } from '../config/site';

const abs = (path: string) => new URL(path, site.url).toString();

const sameAs = [site.redes.instagram, site.musica.spotify, site.musica.youtube, site.musica.youtubeMusic].filter(Boolean);

/** Entidad principal: el artista / agrupación. Va en todas las páginas. */
export const artistSchema = {
  '@context': 'https://schema.org',
  '@type': ['MusicGroup', 'PerformingGroup'],
  '@id': `${site.url}/#artista`,
  name: site.name,
  url: site.url,
  logo: abs(site.assets.logoBlanco),
  image: abs(site.assets.ogImage),
  description: site.description,
  genre: ['Baladas', 'Pop', 'Rock en español', 'Crossover'],
  email: site.email,
  telephone: `+${site.whatsapp}`,
  areaServed: site.cobertura.map((name) => ({ '@type': 'City', name })),
  ...(sameAs.length ? { sameAs } : {}),
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#web`,
  name: site.name,
  url: site.url,
  inLanguage: site.locale,
  publisher: { '@id': `${site.url}/#artista` },
};

export function serviceSchema(opts: { name: string; description: string; path: string; serviceType: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url: abs(opts.path),
    provider: { '@id': `${site.url}/#artista` },
    areaServed: site.cobertura.map((name) => ({ '@type': 'City', name })),
  };
}

export function faqSchema(faq: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function articleSchema(opts: { title: string; description: string; path: string; date: Date }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: opts.title,
    description: opts.description,
    url: abs(opts.path),
    datePublished: opts.date.toISOString(),
    dateModified: opts.date.toISOString(),
    inLanguage: site.locale,
    image: abs(site.assets.ogImage),
    author: { '@id': `${site.url}/#artista` },
    publisher: { '@id': `${site.url}/#artista` },
  };
}

export const gameSchema = {
  '@context': 'https://schema.org',
  '@type': ['VideoGame', 'SoftwareApplication'],
  name: site.juego.nombre,
  url: abs(routes.juego),
  image: abs(site.assets.juegoArte),
  applicationCategory: 'GameApplication',
  operatingSystem: 'Android, Windows, Web',
  softwareVersion: site.juego.version,
  inLanguage: site.locale,
  sameAs: [site.juego.url],
  publisher: { '@type': 'Organization', name: site.juego.estudio, url: 'https://tivisoft.com' },
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'COP' },
};
