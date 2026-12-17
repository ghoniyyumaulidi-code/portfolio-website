import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import type { Asset, Block, CaseStudy, GalleryRow, Media, Work } from './types';
import { sampleCases, sampleWorks } from './sample';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

const client = projectId
  ? createClient({ projectId, dataset, apiVersion: '2025-01-01', useCdn: false })
  : null;
const builder = client ? imageUrlBuilder(client) : null;

// Images are served as WebP/AVIF automatically (auto=format), sized for the screen.
// GIFs are heavy (often 15-20 MB), so they are served as an animated WebP at a modest size
// (Sanity keeps the animation), plus a first-frame JPG that shows instantly while it loads.
function img(source: any, width = 2000): Media | undefined {
  if (!source?.asset || !builder) return undefined;
  const b = builder.image(source);
  const natural = source.asset?.metadata?.dimensions?.width ?? width;
  const anim = source.asset?.mimeType === 'image/gif';
  const w = anim ? Math.min(width, natural, 960) : width;
  return {
    url: anim ? b.width(w).format('webp').quality(70).url() : b.width(w).auto('format').quality(82).url(),
    still: anim ? b.width(w).format('jpg').quality(78).url() : undefined,
    thumb: b.width(320).format('jpg').quality(70).url(),
    anim,
    ratio: source.asset?.metadata?.dimensions?.aspectRatio,
    alt: source.alt,
  };
}

const imageFields = `{..., asset->{_id, url, mimeType, metadata{dimensions}}}`;
const bodyQuery = `[]{
  ...,
  _type == "image" => {..., asset->{_id, url, mimeType, metadata{dimensions}}},
  _type == "imagePair" => {..., left${imageFields}, right${imageFields}},
  _type == "video" => {..., "url": file.asset->url, poster${imageFields}}
}`;

function mapBody(body: any[] = []): Block[] {
  return body.map((b) => {
    if (b._type === 'image') return { _type: 'image', _key: b._key, image: img(b, 1600) ?? { placeholder: b.alt || 'Image', ratio: 16 / 9 }, caption: b.caption };
    if (b._type === 'imagePair') return { _type: 'imagePair', _key: b._key, left: img(b.left, 1200)!, right: img(b.right, 1200)!, caption: b.caption };
    if (b._type === 'video') return { _type: 'video', _key: b._key, url: b.url, poster: img(b.poster, 1600), caption: b.caption };
    return b;
  });
}

// An image, or a video with the image as its first frame.
function asset(x: any): Asset | undefined {
  if (!x) return undefined;
  const pic = img(x.image, 2400);
  if (x.video) return { kind: 'video', url: x.video, poster: pic?.still ?? pic?.url, alt: x.alt };
  if (pic) return { kind: 'image', url: pic.url!, still: pic.still, alt: x.alt ?? pic.alt };
  return undefined;
}

let casesCache: CaseStudy[] | null = null;
let worksCache: Work[] | null = null;

export async function getCases(): Promise<CaseStudy[]> {
  if (casesCache) return casesCache;
  if (!client) return (casesCache = sampleCases);
  const rows = await client.fetch(`*[_type == "caseStudy" && defined(slug.current)] | order(orderRank asc, _createdAt desc){
    ..., "slug": slug.current, cover${imageFields}, body${bodyQuery}
  }`);
  if (!rows.length) return (casesCache = sampleCases);
  return (casesCache = rows.map((r: any) => ({
    ...r,
    team: r.team ?? [],
    cover: img(r.cover) ?? { placeholder: 'No cover yet', ratio: 16 / 10 },
    body: mapBody(r.body),
  })));
}

export async function getWorks(): Promise<Work[]> {
  if (worksCache) return worksCache;
  if (!client) return (worksCache = sampleWorks);
  const rows = await client.fetch(`*[_type == "work" && defined(slug.current)] | order(orderRank asc, _createdAt desc){
    ..., "slug": slug.current, cover${imageFields},
    "hero": hero{ image${imageFields}, "video": video.asset->url },
    rows[]{ _key, layout, caption, items[]{ alt, image${imageFields}, "video": video.asset->url } }
  }`);
  if (!rows.length) return (worksCache = sampleWorks);
  return (worksCache = rows.map((r: any) => ({
    ...r,
    cover: img(r.cover) ?? { placeholder: 'No cover yet', ratio: 4 / 3 },
    hero: asset(r.hero),
    rows: (r.rows ?? []).map((row: any): GalleryRow => ({
      _key: row._key,
      layout: row.layout ?? 'single',
      caption: row.caption,
      items: (row.items ?? []).map(asset).filter(Boolean) as Asset[],
    })),
  })));
}

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
