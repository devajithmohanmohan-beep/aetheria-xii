/** Lightweight per-route SEO helper for the static SPA (no server rendering). */
export function setSeo(title: string, description: string, jsonLd?: Record<string, unknown>): void {
  if (typeof document === 'undefined') return;
  document.title = title;
  const ensure = (name: string, attr: 'name' | 'property' = 'name'): HTMLMetaElement => {
    let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, name);
      document.head.appendChild(el);
    }
    return el;
  };
  ensure('description').setAttribute('content', description);
  ensure('og:title', 'property').setAttribute('content', title);
  ensure('og:description', 'property').setAttribute('content', description);
  ensure('og:type', 'property').setAttribute('content', 'website');
  ensure('og:url', 'property').setAttribute('content', window.location.href);
  ensure('twitter:card', 'name').setAttribute('content', 'summary_large_image');
  ensure('twitter:title', 'name').setAttribute('content', title);
  ensure('twitter:description', 'name').setAttribute('content', description);
  // canonical
  let canon = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canon) {
    canon = document.createElement('link');
    canon.rel = 'canonical';
    document.head.appendChild(canon);
  }
  canon.href = window.location.href.split('#')[0] + window.location.hash;

  // JSON-LD structured data
  const existing = document.getElementById('aetheria-jsonld');
  if (jsonLd) {
    const script = (existing ?? document.createElement('script')) as HTMLScriptElement;
    script.id = 'aetheria-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLd);
    if (!existing) document.head.appendChild(script);
  } else if (existing) {
    existing.remove();
  }
}

/** Build a Course JSON-LD object for a subject/chapter route. */
export function courseJsonLd(name: string, description: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name,
    description,
    provider: { '@type': 'Organization', name: 'AETHERIA XII' },
  };
}