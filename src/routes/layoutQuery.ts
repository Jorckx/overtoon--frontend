import { getImages, globalSeoQuery, type seoQueryType, type imageType   } from '#lib/queries/index.js';

export type layoutQueryType = {
  isErrorPage: true;
  result?: {
    id: string;
    title: string;
    headline?: string,
    ui?: string,
    menu?: {
      id: string,
      title: string,
      isListed: string,
      modified: string,
      url: string,
    }[];
    children?: {
      id: string,
      title: string,
      isListed: string,
      modified: string,
      url: string,
    }[];
    seo: seoQueryType,
  }
};

export const layoutQuery = {
	query: 'site',
	select: {
    title: true,
		// translatable UI strings (site.yml → Interface tab)
		ui: 'site.ui.toObject',
		// description: true,
		// maintenance: 'site.maintenance',
    menu: {
      query: 'site.menu.toPages',
			select: {
				id: true,
				title: true,
				isListed: true,
				modified: "page.modified('c', 'date')",
				url: 'page.url'
			}
		},
    footermenu: {
      query: 'site.footermenu.toPages',
			select: {
				id: true,
				title: true,
				isListed: true,
				modified: "page.modified('c', 'date')",
				url: 'page.url'
			}
    },
    social: {
      query: 'page("about").social.toStructure',
      select: {
        platform: true,
        url: true,
      }
    },
		children: {
			query: 'site.children',
			select: {
				id: true,
				title: true,
				isListed: true,
			}
    },
    seo: globalSeoQuery ? globalSeoQuery : null,
	}
}
