/** Lightweight per-route SEO helper for the static SPA (no server rendering). */
export function setSeo(title: string, description: string): void {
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
}
