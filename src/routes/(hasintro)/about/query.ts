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
export function getPageQuery() {
  return{
  	query: `page("about")`,
    select: {
      title: true,
      intro: 'page.intro.inline',
      gallery: getImages('page.gallery.toFiles'),
      blocks: 'page.blocks.toBlocks',
      studiointro: 'page.studiointro.inline',
      seo: getSeoQuery,
      // contact
      address: true,
      email: true,
      phone: true,
      vat: true,
      social: {
        query: 'page.social.toStructure',
        select: {
          platform: true,
          url: true,
        }
      },
      team: {
        query: 'page.team.toStructure',
        select: {
          name: true,
          function: true,
          email: true,
          image: getImages('structureItem.image.toFile')
        }
      },
      partners: {
        query: 'page.partners.toStructure',
        select: {
          label: true,
          logo: {
            query: 'structureItem.logo.toStructure',
            select: {
              logo: getImages('structureItem.logo.toFile'),
              link: true,
            }
          },
        }
      },
      studios: {
        query: 'page.studios.toStructure',
        select: {
          name: true,
          text: true,
          images: getImages('structureItem.images.toFiles')
        }
      }
  	}
  }
};
