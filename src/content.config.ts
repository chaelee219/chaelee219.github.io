import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per insert lives in src/content/entries/.
// The file name doesn't matter; the `page` number becomes the address (/p/10/).
const entries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/entries' }),
  schema: z.object({
    page: z.number(),                       // book page of the insert -> /p/<page>/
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
