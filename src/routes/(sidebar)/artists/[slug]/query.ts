import { getImages, getSeoQuery, type seoQueryType, type imageType  } from '#lib/queries/index.js';

export type pageQueryType = {
  // isErrorPage: true,
  // result?: {
    id: string;
    title: string;
    text?: string,
    images?: imageType;
    gallery?: imageType[];
    cover?: imageType;
    blocks?: string;
    seo: seoQueryType
  // }
};
export function getPageQuery(pageId: string) {
  return{
  	query: `page("${pageId}")`,
    select: {
      title: true,
      text: 'page.text',
      cover: getImages('page.cover.toFile'),
      gallery: getImages('page.gallery.toFiles'),
      activities: 'page.publicActivities',
      links: {
        query: 'page.links.toStructure',
        select: {
          id: 'structureItem.link.toPage?.id ?? structureItem.link',
          // id: 'structureItem.link.toPage ? structureItem.link.toPage.id : structureItem.link',
          label: true,
        }
      },
      periods: {
        query: 'page.periods.toStructure',
        select: {
          start: 'structureItem.start',
          end: 'structureItem.end',
          year: 'structureItem.start.toDate("y")',
          yearonly: 'structureItem.yearonly.toBool',
          residencetype: true,
          // event: {
          //   query: 'structureItem.event.toPages',
          //   select: {
          //     id: true,
          //     title: true
          //   }
          // }
        },
      },
      presentations: {
        query: 'page.presentations.toStructure',
        select: {
          text: 'structureItem.text',
          link: 'structureItem.link',
        },
      },
      blocks: 'page.blocks.toBlocks',
  		seo: getSeoQuery
  	}
  }
};
