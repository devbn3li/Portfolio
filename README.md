# devbn3li.app

The source of [devbn3li.app](https://devbn3li.app), the portfolio of Mohamed Ali (devbn3li), a full-stack software engineer in Cairo.

It is one page: the hero, skills in three layers (interface, API, pipeline), what he built and runs, experience, about and contact.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) with React 19 and TypeScript
- [Tailwind CSS](https://tailwindcss.com) 3, with the palette replaced by the colour roles in `brand/colors.json`
- Mona Sans through `next/font`, with the wide cut for display type
- Deployed to [Cloudflare Workers](https://workers.cloudflare.com) with [OpenNext](https://opennext.js.org/cloudflare)

The page is prerendered at build time. The motion is CSS, tied to the scroll where the browser supports it, plus a few small client components. The animations are switched off for visitors who ask for reduced motion.

## Run it

You need Node.js 22.18 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Runs the site locally with Next.js |
| `pnpm lint` | Checks the code with ESLint |
| `pnpm build` | Builds the Worker into `.open-next/` |
| `pnpm preview` | Builds, then serves the Worker locally with Wrangler |
| `pnpm run deploy` | Builds, then deploys to Cloudflare |

Use `pnpm run deploy`, not `pnpm deploy`: the short form is a command of pnpm's own.

## Where things are

| Path | What is in it |
| --- | --- |
| `app/` | The layout, the page, the 404 page, and the metadata files (icons, manifest, sitemap, robots, link-preview image) |
| `components/site/` | One component per section, and the small interactive pieces |
| `components/site/content.ts` | Every word of factual content on the page |
| `lib/brand.ts` | Turns `brand/colors.json` into the CSS variables that Tailwind reads |
| `lib/structured-data.ts` | The schema.org JSON-LD, built from `content.ts` |
| `brand/` | The colours, the mark and the source photos |
| `scripts/` | Generators for the icons and the link-preview image |
| `public/llms.txt` | A plain-text summary of the page for AI crawlers |
| `public/_headers` | Cache headers for the files Cloudflare serves directly |

## Changing things

**Text.** Edit `components/site/content.ts`. The page, the metadata and the structured data all read from it. `public/llms.txt` is written by hand, so update it to match.

**Colours.** Edit `brand/colors.json`. Components use role names only (`bg-paper`, `text-ink`, `bg-deep`), so no hex value appears in a component. `paper`, `ink`, `muted` and `link` have a light and a dark value; the other roles are the same in both themes. Then regenerate the icons and the link-preview image, which have the colours baked in.

**Icons and the link-preview image.** Both are files in the repository, drawn by scripts:

```bash
node scripts/generate-icons.mjs   # favicon, app icons, the marks in brand/
node scripts/generate-og.mjs      # app/opengraph-image.jpg
```

Run the first after changing a colour or the mark, and the second after changing the name, the role line, the hero sentence, the photo or a colour. The second one fetches the typeface from Google Fonts, so it needs a network connection.

## Notes for contributors and coding agents

Next.js 16 differs from earlier versions in ways that matter. Read `AGENTS.md` before changing framework code.
