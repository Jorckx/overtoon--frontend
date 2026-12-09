import { getImages, globalSeoQuery, type seoQueryType, type imageType  } from '#lib/queries/index.js';

export type pageChildrenType = {
  title: string,
  headline: string,
  startdate: string,
  artists: string,
  cover: imageType,
}
export type pageQueryType = {
  isErrorPage: true,
  result?: {
    id: string;
    title: string;
    highlights?: pageChildrenType[],
    seo: seoQueryType
  }
};

export const pageQuery  = {
  query: 'page("home")',
  select: {
    id: true,
    title: true,
		headline: 'page.headline.inline',
    news: {
      query: 'page("updates").announcements.toPages',
      select: {
        id: true,
        title: true,
        category: true,
        isListed: true,
        link: 'page.highlight.toObject.link',
        highlightSum: 'page.highlight.toObject.summary.inline',
        highlightSub: 'page.highlight.toObject.subtitle.inline',
        highlightEnd: 'page.highlight.toObject.end.toDate',
				modified: "page.modified('c', 'date')",
      }
    },
    activities: {
      query: 'page("activities").children.listed',
      select: {
        id: true,
        title: true,
        artists: {
          query: 'page.artists.toPages',
          select: {
            title: true,
            id: true,
          }
        }
      }
    },
    residents: {
      query: 'page("artists").children.listed',
      select: {
        id: true,
        title: true,
        cover: getImages('page.cover.toFile'),
        periods: {
          query: 'page.periods.toStructure',
          select: {
            start: 'structureItem.start',
            end: 'structureItem.end',
            yearonly: 'structureItem.yearonly.toBool',
            links: true,
            residencetype: true,
          }
        }
      }
    },
  	highlights: {
      query: "page.highlights.toStructure.shuffle",
      select: {
        text: 'structureItem.text.resolvePermalinks',
        page: {
          query: 'structureItem.page.toPages',
          select: {
            title: 'page.title',
            id: true,
            parent: 'page.parent().title',
            parentId: 'page.parent().id',
            headline: 'page.headline',
            // https://unicode-org.github.io/icu/userguide/format_parse/datetime/#date-field-symbol-table
            startdate: 'page.startdate.toDate("LLLL d y")',
            artists: 'page.artists.toPages',
            cover: getImages('page.cover.toFiles?.first'),
            random: getImages('page.gallery.toFiles?.shuffle.first'),
            }
          }
        }
    },
    // seo: globalSeoQuery ? globalSeoQuery : null,
	}
}
