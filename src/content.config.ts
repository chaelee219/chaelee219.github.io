import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per insert lives in src/content/entries/.
// The file name doesn't matter; the page numbers become the address.
// An insert sits between two pages, so it has `page` and `pageEnd`: 20 + 21 -> label "pg.20–21", address /p/20-21/.
const entries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/entries' }),
  schema: z.object({
    page: z.number(),                       // book page before the insert (20)
    pageEnd: z.number().optional(),         // book page after the insert (21). Label pg.20–21, address /p/20-21/
    oldPages: z.array(z.number()).default([]), // earlier single-page addresses (/p/10/) that should forward here
    title: z.string(),                      // English title (used for sorting)
    titleKo: z.string().optional(),         // Korean title
    step: z.enum(['prepare', 'equip', 'inspect', 'disrupt', 'recover']),
    tags: z.array(z.string()).default([]),  // lexicon words, e.g. ["archive", "boundary"]
    video: z.string().optional(),           // "p10.mp4" (in public/media) or a full https:// link. Empty = placeholder
    activity: z.string().optional(),        // "thought-exterminator" -> the frame shows the interactive page /play/<activity>/ instead of a video
    thumbnail: z.string().optional(),       // "p10.jpg" (in public/media). Empty = placeholder
    source: z.string().optional(),          // link for the SOURCE button
    notes: z.array(z.string()).default([]), // marginalia, alternating left / right
  }),
});

export const collections = { entries };
