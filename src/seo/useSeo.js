import { useEffect } from 'react';
import { SITE_NAME, SITE_URL, SOCIAL_IMAGE } from './seo';

function upsert(selector, create, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(create);
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

/**
 * Applies per-route <title>, description, canonical, Open Graph and Twitter tags.
 * `path` is the clean pathname (no hash / query).
 */
export default function useSeo({ title, description, path, noindex = false }) {
  useEffect(() => {
    const url = `${SITE_URL}${path === '/' ? '/' : path.replace(/\/$/, '')}`;
    document.title = title;
    upsert('meta[name="description"]', 'meta', { name: 'description', content: description });
    upsert('meta[name="robots"]', 'meta', { name: 'robots', content: noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large' });
    upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });

    const og = { 'og:title': title, 'og:description': description, 'og:url': url, 'og:site_name': SITE_NAME, 'og:type': 'website', 'og:image': SOCIAL_IMAGE };
    Object.entries(og).forEach(([property, content]) => upsert(`meta[property="${property}"]`, 'meta', { property, content }));

    const tw = { 'twitter:card': 'summary', 'twitter:title': title, 'twitter:description': description, 'twitter:image': SOCIAL_IMAGE };
    Object.entries(tw).forEach(([name, content]) => upsert(`meta[name="${name}"]`, 'meta', { name, content }));
  }, [title, description, path, noindex]);
}
