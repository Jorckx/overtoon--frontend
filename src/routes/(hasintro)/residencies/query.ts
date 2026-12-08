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

const resicenyQuery = {
	query: 'page.children',
	select: {
		isListed: true,
		id: true,
    title: true,
    text: 'page.text.inline',
    periods: true,
  },
}
export const pageQuery  = {
 	query: `page("residencies")`,
  select: {
    title: true,
    intro: 'page.intro.inline',
    intro2: 'page.intro2.inline',
    images: getImages('page.files'),
    blocks: 'page.blocks.toBlocks',
    residencies: resicenyQuery,
		seo: getSeoQuery
 	}
};
