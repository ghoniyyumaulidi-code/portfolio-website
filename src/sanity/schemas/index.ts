import { defineField, defineType, defineArrayMember } from 'sanity';
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list';

// Shared building blocks for long content: text, headings, single images,
// two images side by side, and muted looping videos.
const mediaImage = defineArrayMember({
  type: 'image',
  name: 'image',
  title: 'Image',
  options: { hotspot: true },
  fields: [
    { name: 'alt', type: 'string', title: 'What the image shows', description: 'Also shown as a grey placeholder while the image is still empty.' },
    { name: 'caption', type: 'string', title: 'Caption (optional)' },
  ],
});

const imagePair = defineArrayMember({
  type: 'object',
  name: 'imagePair',
  title: 'Two images side by side',
  fields: [
    { name: 'left', type: 'image', title: 'Left image' },
    { name: 'right', type: 'image', title: 'Right image' },
    { name: 'caption', type: 'string', title: 'Caption (optional)' },
  ],
  preview: { select: { media: 'left', title: 'caption' }, prepare: (v) => ({ ...v, title: v.title || 'Two images' }) },
});

const video = defineArrayMember({
  type: 'object',
  name: 'video',
  title: 'Video (MP4 loop)',
  fields: [
    { name: 'file', type: 'file', title: 'MP4 file', options: { accept: 'video/mp4' } },
    { name: 'poster', type: 'image', title: 'Poster image (first frame)' },
    { name: 'caption', type: 'string', title: 'Caption (optional)' },
  ],
  preview: { select: { media: 'poster', title: 'caption' }, prepare: (v) => ({ ...v, title: v.title || 'Video' }) },
});

const mediaItem = defineArrayMember({
  type: 'object',
  name: 'mediaItem',
  title: 'Image or video',
  fields: [
    { name: 'image', type: 'image', title: 'Image', description: 'Any ratio. It is fitted inside its area, never cropped.' },
    { name: 'video', type: 'file', title: 'Video (MP4, optional)', options: { accept: 'video/mp4' }, description: 'If added, the video plays muted on loop instead of the image. The image is then used as its first frame.' },
    { name: 'alt', type: 'string', title: 'Short description (for accessibility)' },
  ],
  preview: { select: { media: 'image', alt: 'alt', video: 'video.asset.originalFilename' }, prepare: (v) => ({ media: v.media, title: v.video ? `Video: ${v.video}` : v.alt || 'Image' }) },
});

const embed = defineArrayMember({
  type: 'object',
  name: 'embed',
  title: 'Prototype / embed (Figma, YouTube)',
  fields: [
    { name: 'url', type: 'string', title: 'Link', description: 'A Figma prototype or file link, or a YouTube link. Make sure it is shared as "anyone with the link can view".' },
    { name: 'caption', type: 'string', title: 'Caption (optional)' },
  ],
  preview: { select: { title: 'caption', subtitle: 'url' }, prepare: (v: any) => ({ title: v.title || 'Embed', subtitle: v.subtitle }) },
});

const LAYOUTS = [
  { title: '1 item, centred (one screen tall)', value: 'single' },
  { title: '2 items, equal', value: 'equal' },
  { title: '2 items, left bigger', value: 'bigLeft' },
  { title: '2 items, right bigger', value: 'bigRight' },
];

const galleryRow = defineArrayMember({
  type: 'object',
  name: 'galleryRow',
  title: 'Row',
  fields: [
    { name: 'layout', type: 'string', title: 'Layout', initialValue: 'single', options: { list: LAYOUTS, layout: 'radio' }, validation: (r: any) => r.required() },
    {
      name: 'items',
      type: 'array',
      title: 'Images or videos (in order, left to right)',
      of: [mediaItem],
      validation: (r: any) => r.min(1).max(2).custom((items: any[] = [], ctx: any) => {
        const want = ctx.parent?.layout === 'single' ? 1 : 2;
        return items.length === want ? true : `This layout needs ${want} item${want > 1 ? 's' : ''}`;
      }),
    },
    { name: 'caption', type: 'string', title: 'Caption (optional)' },
  ],
  preview: {
    select: { layout: 'layout', media: 'items.0.image', caption: 'caption' },
    prepare: (v: any) => ({ media: v.media, title: LAYOUTS.find((l) => l.value === v.layout)?.title ?? 'Row', subtitle: v.caption }),
  },
});

const richText = defineArrayMember({
  type: 'block',
  styles: [
    { title: 'Normal', value: 'normal' },
    { title: 'Section heading', value: 'h2' },
    { title: 'Sub heading', value: 'h3' },
    { title: 'Quote / How might we', value: 'blockquote' },
  ],
  lists: [{ title: 'Bullets', value: 'bullet' }, { title: 'Numbers', value: 'number' }],
  marks: {
    decorators: [{ title: 'Bold', value: 'strong' }, { title: 'Italic', value: 'em' }],
    annotations: [{ name: 'link', type: 'object', title: 'Link', fields: [{ name: 'href', type: 'string', title: 'URL or page, e.g. /case/... or https://...' }] }],
  },
});

export const caseStudy = defineType({
  name: 'caseStudy',
  title: 'Case Studies',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({ name: 'company', type: 'string', description: 'Shown on the right of the list, e.g. Vida' }),
    defineField({ name: 'summary', type: 'text', rows: 3, description: 'One sentence under the title. Outcome first.' }),
    defineField({ name: 'role', type: 'string' }),
    defineField({ name: 'year', type: 'string' }),
    defineField({ name: 'platform', type: 'string' }),
    defineField({ name: 'team', type: 'array', of: [{ type: 'string' }], validation: (r) => r.max(3), description: 'Up to 3 names' }),
    defineField({ name: 'cover', type: 'image', options: { hotspot: true }, description: 'Best at 16:10 (1600×1000). Other ratios are shown whole.' }),
    defineField({ name: 'metricValue', title: 'Outcome number', type: 'string', description: 'e.g. 15% → 23% (optional)' }),
    defineField({ name: 'metricLabel', title: 'Outcome label', type: 'string', description: 'e.g. Conversion rate' }),
    defineField({ name: 'result', title: 'Result on hover', type: 'string', description: 'Short line on the cover when the row is hovered, e.g. Conversion 15% to 23%' }),
    defineField({
      name: 'body',
      title: 'Content',
      type: 'array',
      description: 'Use "Section heading" for each part (Overview, The problem…). They become the jump links at the bottom of the screen.',
      of: [richText, mediaImage, imagePair, video, embed],
    }),
    orderRankField({ type: 'caseStudy' }),
  ],
  orderings: [orderRankOrdering],
  preview: { select: { title: 'title', subtitle: 'company', media: 'cover' } },
});

export const work = defineType({
  name: 'work',
  title: 'Works',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({
      name: 'category',
      type: 'string',
      options: { list: ['Branding', 'Website', 'Apps', 'Dashboard', 'AI Product'] },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'client', type: 'string' }),
    defineField({ name: 'year', type: 'string' }),
    defineField({ name: 'url', title: 'Website', type: 'url', description: 'Live link of the project (optional). Shown after Year.' }),
    defineField({ name: 'background', type: 'text', rows: 4, description: '2 to 3 sentences: what it is, the challenge, how you solved it.' }),
    defineField({ name: 'cover', type: 'image', options: { hotspot: true }, description: 'Best at 4:3, e.g. 2400 × 1800 px. Home and More Works show it at 4:3, so keep the important part in the middle.', validation: (r) => r.required() }),
    defineField({
      name: 'hero',
      title: 'Hero (top of the page)',
      type: 'object',
      description: 'Image or video next to the project info. Leave empty to use the cover.',
      fields: [
        { name: 'image', type: 'image', title: 'Image' },
        { name: 'video', type: 'file', title: 'Video (MP4, optional)', options: { accept: 'video/mp4' }, description: 'Plays muted on loop. The image above is used as its first frame.' },
      ],
    }),
    defineField({
      name: 'rows',
      title: 'Project images',
      type: 'array',
      description: 'Each row fills one screen. Drag rows to change the order.',
      of: [galleryRow],
    }),
    orderRankField({ type: 'work' }),
  ],
  orderings: [orderRankOrdering],
  preview: { select: { title: 'title', subtitle: 'category', media: 'cover' } },
});

export const schemaTypes = [caseStudy, work];
