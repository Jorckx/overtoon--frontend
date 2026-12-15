import { getImages } from './images';
export type seoQueryType = {
  sitetitle: string,
  seotitle: string,
  seotags: string,
  seometa: string,
  shareimage: string
}
export const globalSeoQuery = {
	query: 'site',
	select: {
		sitetitle: 'site.title',
		seotitle: 'site.seotitle',
		seotags: 'site.seotags',
    seometa: 'site.seometa',
    // broken queries after update KQL 3.0.0 >> 3.1.0
		// shareimage: getImages('site.shareimage ? site.shareimage.toFiles?.first : null')
		shareimage: getImages('site.shareimage.toFiles?.first'),
	}
};

export const getSeoQuery = {
	query: 'page',
	select: {
		title: true,
		sitetitle: 'site.seotitle',
		seotitle: 'page.seotitle',
		seotags: 'page.seotags',
		seometa: 'page.seometa',
    shareimage: getImages(
      // broken queries after update KQL 3.0.0 >> 3.1.0
			// 'page.shareimage ? page.shareimage.toFiles?.first : site.shareimage.toFiles?.first'
			'page.shareimage.toFiles?.first ?? site.shareimage.toFiles?.first'
		)
	}
}
