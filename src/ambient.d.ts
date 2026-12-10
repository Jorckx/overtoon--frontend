// import type { imageType } from "#lib/queries/images.ts";

// general
interface linksType {
  link: string,
  label: string,
}
interface periodType {
  start: string;
  end: string;
  year: string;
  yearonly: boolean;
  residencetype: string;
}

// page-level
interface artistType {
  isListed: boolean;
  id: string;
  title: string;
  text: string;
  modified: string;
  cover?: imageType;
  links?: linksType[];
  activities?: unknown[]; // depends on what publicActivities returns
  periods: periodType[];
};
interface newsType {
  isListed: boolean,
  id: string,
  title: string,
  subtitle?: string,
  text: string,
  category?: string,
  isListed: boolean
  link?: string,
  highlightSum: string | undefined,
  highlightSub: string | undefined,
  highlightEnd: string | undefined,
  modified: Date,
  cover: imageType,
}
interface activityType {
  id: string,
  title: string,
  artists: artistType[],
}
