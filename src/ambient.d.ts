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
	isListed:? boolean,
  id: string,
  title: string,
  subtitle?: string,
  intro?: true,
  artists?: artistType[],
	location?: string,
  eventtype: string,
  text: string,
  modified: Date,
  year: string,
	start: string,
	end: string,
  cover: imageType,
  links: linksType,
}
interface residenceType {
  isListed: boolean,
	id: string,
  title: string,
  text?: string,
  periods: periodType[],
  opencall: {
    deadline: Date,
    text?: string,
    link?: string,
  }[],
  specs: {
    label: string,
    description: string,
  }[]
}

// About
interface studiosType {
  name: string,
  text: string,
  images: imageType
}
interface socialType {
  url: string,
  platform: string
}
interface teamType {
  name: string,
  function: string,
  email: string,
  image: imageType

}
interface partnerType {
  label: string,
  logo: {
    logo: imageType,
    link: string,
  }[],

}
