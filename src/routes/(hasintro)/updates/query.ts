import { getImages, getSeoQuery, type seoQueryType, type imageType  } from '#lib/queries/index.js';

export type pageQueryType = {
  isErrorPage: true,
  result?: {
    id: string;
    title: string;
    intro?: string,
    images?: imageType;
    blocks?: string;
    seo: seoQueryType
  }
};
const updatesQuery = {
  query: 'page.children.listed',
  select: {
		isListed: true,
		id: true,
    title: true,
    intro: true,
    subtitle: true,
    location: true,
    eventtype: true,
    text: 'page.text.inline',
    modified: "page.modified('c', 'date')",
    year: 'page.start.toDate("Y")',
		start: true,
		end: true,
    cover: getImages('page.cover.toFile'),
  },
}

export const pageQuery  = {
 	query: `page("updates")`,
  select: {
    title: true,
    intro: 'page.intro.inline',
    children: updatesQuery,
		seo: getSeoQuery
 	}
};
