import { getImages, getSeoQuery, type seoQueryType, type imageType  } from '#lib/queries/index.js';

export type pageQueryType = {
  id: string;
  title: string;
  intro?: string,
  intro2?: string,
  images?: imageType;
  blocks?: string;
  residencies?: residenceType[],
  seo: seoQueryType
};

const residenciesQuery = {
	query: 'page.children',
	select: {
		isListed: true,
		id: true,
    title: true,
    text: 'page.text.inline',
    periods: true,
    opencall: {
      query: 'page.opencall.toStructure',
      select: {
        deadline: 'structureItem.deadline.toDate()',
        text: true,
        link: true,
      }
    },
    specs: {
      query: 'page.specs.toStructure',
      select: {
        label: true,
        description: true,
      }
    }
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
    residencies: residenciesQuery,
		seo: getSeoQuery
 	}
};
