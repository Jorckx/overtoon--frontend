import { error } from '@sveltejs/kit';
import { useKqlQuery, getPreview, withPreview } from '#lib/utils/useKirby.js';
// import { getLang, stripLang } from '#lib/utils/i18n.js';
import { getLocale, deLocalizeUrl } from '#lib/paraglide/runtime.js';
import { pageQuery, type pageQueryType } from './query.js';
import { splitResidents } from '#lib/utils/residents.js';
// import type { pageChildrenType } from './query.js';

export const prerender = false;

export async function load({ url, locals }) {
  const lang = getLocale();
  const preview = getPreview(url);
  const pageId = deLocalizeUrl(url).pathname.replace(/^\/|\/$/g, '');

  // query with preview wrapper to iddentify preview-query (hooks >> cache-control: no-store)
  const pageData: pageQueryType = await useKqlQuery(withPreview(pageQuery, preview), lang);
  // const page = pageData?.result ?? pageData;
  if (!pageData) throw error(404, 'Page not found…');

  // residents + residentmode
  const activitiesByArtist = new Map<string, { id: string; title: string }[]>();
  for (const activity of pageData.activities) {
    for (const artist of activity.artists ?? []) {
      const list = activitiesByArtist.get(artist.id) ?? [];
      list.push({ id: activity.id, title: activity.title });
      activitiesByArtist.set(artist.id, list);
    }
  }
  const { residents, mode: residentsMode } = splitResidents(
    (pageData.residents ?? []).map((resident) => ({
      ...resident,
      activities: activitiesByArtist.get(resident.id) ?? [],
    })),
    Date.now()
  );

  // Cache-Tag for this page. The hook sends it with the response (hooks.server.ts && app.d.ts).
  locals.cacheTags.add(`page:${pageId}`);
  // Cache-Tag for this page. The hook sends it with the response (hooks.server.ts && app.d.ts).
  console.log('cachetag:', locals.cacheTags)

  return {
    pageData,
    residents,
    residentsMode,
    isPreview: !!preview,
    metamessage: url.pathname.slice(1)
  };
}
