# 낙법 Breakfall — moving-image archive

Live site: https://chaelee219.github.io
Each insert in the book has its own permanent address: `https://chaelee219.github.io/p/<book pages>/`. An insert sits between two pages, so its entry file has `page: 20` and `pageEnd: 21`: it shows as **pg.20–21** and lives at `/p/20-21/`. If an entry's address ever changes, list the old number under `oldPages` and the old link forwards to the new one.
**Never change an entry's `page`/`pageEnd` once its NFC tag is written.**

## Where things live

| What | Where |
| --- | --- |
| One file per insert (title, page, step, tags, notes, video) | `src/content/entries/` |
| Videos and thumbnails | `public/media/` |
| Each step's lexicon word list (one word per line) | `src/data/lexicon/` |
| Big video on the home page, footer text, "read more" link | `src/data/site.json` |
| Five step photos | `public/images/step-1.png` … `step-5.png` |
| Fonts | `src/styles/global.css` (top) and `public/fonts/` |

## Adding a real video to an entry

1. Compress the video (16:9, H.264 MP4, ideally under 25 MB) and name it after the page, e.g. `p10.mp4`.
2. Export a still frame as `p10.jpg` for the card thumbnail.
3. Put both files in `public/media/`.
4. In `src/content/entries/p10.md`, set `video: "p10.mp4"` and `thumbnail: "p10.jpg"`.

Leave `video` or `thumbnail` empty and the designed placeholder shows instead, in exactly the same frame.

## Editing the lexicon

Open the step's file in `src/data/lexicon/`, paste the list (English, a space, Korean — one per line), and save.
Tag an entry by adding the English word to its `tags:` list. Clicking a word shows every entry tagged with it at `/lexicon/<word>/`.

Every change saved to the `main` branch republishes the site automatically within a couple of minutes.
