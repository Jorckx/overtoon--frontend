// global custom types are managed in >> ./ambient.d.ts
import { getImages, getSeoQuery, type seoQueryType, type imageType } from '#lib/queries/index.js';

export type pageQueryType = {
  id: string;
  title: string;
  intro?: string,
  images?: imageType;
  blocks?: string;
  selection?: artistType[]
  artists?: artistType[],
  seo: seoQueryType
};
const linksQuery  = {
  query: 'page.links.toStructure',
  select: {
    link: true,
    label: true,
  }
}
const artistQuery = {
	isListed: true,
	id: true,
  title: true,
  text: 'page.text.inline',
	modified: "page.modified('c', 'date')",
  cover: getImages('page.cover.toFile'),
  links: linksQuery,
  activities: 'page.publicActivities',
  periods: {
    query: 'page.periods.toStructure.sortBy("start", "desc")',
    select: {
      start: 'structureItem.start',
      end: 'structureItem.end',
      year: 'structureItem.start.toDate("y")',
      yearonly: 'structureItem.yearonly.toBool',
      residencetype: true,
    },
  },
}
export const pageQuery  = {
 	query: `page("artists")`,
  select: {
    title: true,
    intro: 'page.intro.inline',
    images: getImages('page.files'),
    blocks: 'page.blocks.toBlocks',
    selection: {
  		query: 'page.highlight.toPages.shuffle',
      select: artistQuery,
    },
    artists: {
  		query: 'page.children',
      select: artistQuery,
    },
		seo: getSeoQuery
 	}
};
