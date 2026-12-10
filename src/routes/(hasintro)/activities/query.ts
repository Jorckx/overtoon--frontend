import { getImages, getSeoQuery, type seoQueryType, type imageType  } from '#lib/queries/index.js';

export type pageQueryType = {
  id: string;
  title: string;
  intro?: string,
  images?: imageType;
  blocks?: string;
  activities: activityType[],
  seo: seoQueryType
};
const linksQuery = {
  query: 'page.links.toStructure',
  select: {
    link: true,
    label: true,
  }
}
const artistsQuery = {
		query: 'page.artists.toPages',
		select: {
			isListed: true,
			id: true,
      title: true,
    }
}
const activityQuery = {
	query: 'page.children',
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
    artists: artistsQuery,
    links: linksQuery,
  },
}

export const pageQuery  = {
 	query: `page("activities")`,
  select: {
    title: true,
    intro: 'page.intro.inline',
    images: getImages('page.files'),
    blocks: 'page.blocks.toBlocks',
    activities: activityQuery,
		seo: getSeoQuery
 	}
};
