import { getImages, getSeoQuery, type seoQueryType, type imageType  } from '#lib/queries/index.js';



const studiosQuery = {
  query: 'page.studios.toStructure',
  select: {
    name: true,
    text: true,
    images: getImages('structureItem.images.toFiles')
  }
}
const partnersQuery = {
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
}
const teamQuery = {
  query: 'page.team.toStructure',
  select: {
    name: true,
    function: true,
    email: true,
    image: getImages('structureItem.image.toFile')
  }
}
const socialsQuery = {
  query: 'page.social.toStructure',
  select: {
    platform: true,
    url: true,
  }
}

// pageData
export type pageQueryType = {
  id: string;
  title: string;
  intro?: string,
  gallery?: imageType[];
  blocks?: string;
  studiointro?: string;
  seo: seoQueryType;
  address: string,
  email: string,
  phone: string,
  vat: string,
  social: socialType[],
  team: teamType[],
  partners: partnerType[],
  studios: studiosType[],
};
export const pageQuery = {
  	query: 'page("about")',
    select: {
      title: true,
      intro: 'page.intro.inline',
      gallery: getImages('page.gallery.toFiles'),
      blocks: 'page.blocks.toBlocks',
      studiointro: 'page.studiointro.inline',
      address: true,
      email: true,
      phone: true,
      vat: true,
      social: socialsQuery,
      team: teamQuery,
      partners: partnersQuery,
      studios: studiosQuery,
      // seo
      seo: getSeoQuery,
  	}
}
