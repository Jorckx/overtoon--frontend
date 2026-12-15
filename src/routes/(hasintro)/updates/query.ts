import { getImages, getSeoQuery, type seoQueryType  } from '#lib/queries/index.js';

export type pageQueryType = {
  id: string;
  title: string;
  intro?: string,
  children: newsType[],
  seo: seoQueryType
};
const updatesQuery = {
  query: 'page.children.listed',
  select: {
		isListed: true,
		id: true,
    title: true,
    intro: true,
    subtitle: true,
    category: true,
    text: 'page.text.inline',
    modified: "page.modified('c', 'date')",
    year: 'page.start.toDate("Y")',
    cover: getImages('page.cover.toFile'),
  },
}

export const pageQuery  = {
 	query: `page("updates")`,
  select: {
    id: true,
    title: true,
    intro: 'page.intro.inline',
    children: updatesQuery,
		seo: getSeoQuery
 	}
};
