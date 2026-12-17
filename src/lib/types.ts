// A media item is either a real asset from the CMS (url) or a grey placeholder.
export type Media = {
  url?: string;
  placeholder?: string;
  ratio?: number;
  alt?: string;
  /** Animated GIF covers: `url` is a light animated WebP, `still` its first frame (JPG). */
  anim?: boolean;
  still?: string;
  /** Small first-frame JPG for tiny previews (hero trail). */
  thumb?: string;
};

export type Block =
  | { _type: 'block'; _key: string; style?: string; listItem?: string; markDefs?: { _key: string; _type: string; href?: string }[]; children: { text: string; marks?: string[] }[] }
  | { _type: 'image'; _key: string; image: Media; caption?: string }
  | { _type: 'imagePair'; _key: string; left: Media; right: Media; caption?: string }
  | { _type: 'video'; _key: string; url?: string; poster?: Media; caption?: string }
  | { _type: 'embed'; _key: string; url?: string; caption?: string };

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
  /** Top media next to the info. Image or video; falls back to the cover. */
  hero?: Asset;
  /** Detail rows, each one screen tall, in the order they are listed. */
  rows: GalleryRow[];
};

/** One image or video. Its own ratio is kept; it is fitted inside its area. */
export type Asset = {
  still?: string; kind: 'image' | 'video'; url: string; poster?: string; alt?: string };

/**
 * single: one item centred in a screen-tall area
 * equal: two items, same width
 * bigLeft / bigRight: two items, the named side wider (60/40)
 */
export type GalleryRow = { _key: string; layout: 'single' | 'equal' | 'bigLeft' | 'bigRight'; items: Asset[]; caption?: string };
