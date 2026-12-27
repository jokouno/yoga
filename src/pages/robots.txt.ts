import type { APIRoute } from 'astro';
import { searchEnabled } from '../lib/data';

export const GET: APIRoute = ({site}) => {
  // Crawlers must be able to read noindex tags on excluded pages.
  const sitemap = searchEnabled ? `Sitemap: ${new URL('/sitemap.xml', site).href}\n` : '';
  return new Response('User-agent: *\nAllow: /\n\n' + sitemap,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
