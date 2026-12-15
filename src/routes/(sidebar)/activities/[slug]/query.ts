import { getImages, getSeoQuery, type seoQueryType, type imageType  } from '#lib/queries/index.js';

export type pageQueryType = {
  id: string;
  title: string;
  text?: string,
  images?: imageType;
  cover: imageType;
  gallery?: imageType[];
  artists: artistType[];
  blocks?: string;
  seo: seoQueryType
};
export function getPageQuery(pageId: string) {
  return{
  	query: `page("${pageId}")`,
    select: {
      title: true,
      subtitle: true,
      text: 'page.text',
      images: getImages('page.files'),
      cover: getImages('page.cover.toFile'),
      gallery: getImages('page.gallery.toFiles'),
      artists: {
        query: 'page.artists.toPages',
        select: {
          title: true,
          id: true,
        }
      },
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
          yearonly: true,
          year: 'structureItem.start.toDate("y")',
          links: true
        },
      },
      specs: {
        query: 'page.specs.toStructure',
        select: {
          description: 'structureItem.description.inline',
          label: true,
          names: {
            query: 'structureItem.names.toStructure',
            select: {
              name: 'structureItem.name.inline',
              link: 'structureItem.link',
            }
          }
        },
      },
      featuring: {
        query: 'page.featuring.toStructure',
        select: {
          description: 'structureItem.description.inline',
          label: true,
          names: {
            query: 'structureItem.names.toStructure',
            select: {
              name: 'structureItem.name.inline',
              link: 'structureItem.link',
            }
          }

        },
      },
      blocks: 'page.blocks.toBlocks',
  		seo: getSeoQuery
  	}
  }
};
