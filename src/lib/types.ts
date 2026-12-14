// A media item is either a real asset from the CMS (url) or a grey placeholder.
export type Media = {
  url?: string;
  placeholder?: string;
  ratio?: number;
  alt?: string;
};

export type Block =
  | { _type: 'block'; _key: string; style?: string; listItem?: string; children: { text: string; marks?: string[] }[] }
  | { _type: 'image'; _key: string; image: Media; caption?: string }
  | { _type: 'imagePair'; _key: string; left: Media; right: Media; caption?: string }
  | { _type: 'video'; _key: string; url?: string; poster?: Media; caption?: string };

export type CaseStudy = {
  slug: string;
  title: string;
  company?: string;
  summary?: string;
  role?: string;
  year?: string;
  platform?: string;
  team?: string[];
  cover: Media;
  metricValue?: string;
  metricLabel?: string;
  /** Short result shown on the cover when the row is hovered, e.g. "Conversion 15% to 23%" */
  result?: string;
  body: Block[];
};

export type Work = {
  slug: string;
  title: string;
  category: string;
  client?: string;
  year?: string;
  /** Live website of the project. Shown after Year when filled. */
  url?: string;
  background?: string;
  cover: Media;
  /** Muted looping video shown as the hero instead of the cover. */
  video?: string;
  /** First frame shown before the video plays. */
  videoPoster?: string;
  gallery: Block[];
};
