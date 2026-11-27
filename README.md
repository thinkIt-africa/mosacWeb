# MOSAC website

The new website for Motorsport Africa Club (MOSAC), built with Next.js, TypeScript and Tailwind CSS.

## Run it locally

You need [Node.js](https://nodejs.org/) 20.9 or newer (22 LTS recommended).

```bash
npm install        # first time only
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run build      # production build (also type-checks)
npm start          # serve the production build
npm run lint       # ESLint
```

Copy `.env.example` to `.env.local` if you need to change any settings.

## Where things are

```
src/
  app/                 Pages (one folder per URL), sitemap, robots, 404
    actions/           Server actions (form handling)
  components/
    layout/            Header (menu from doc 06), footer
    sections/          Heroes, cards, gallery, CTA bands, event browser
    forms/             Accessible enquiry form
    ui/                Buttons, logo, tags, section headings
  content/             Site content (copy from doc 01) — see below
  lib/content.ts       The ONLY place pages read content from
  types/content.ts     Content model (from doc 03, section T)
public/images/photos/  Main photos (see public/images/README.md)
public/images/archive/ Event gallery photos
docs/                  Roadmap notes, decisions log, content gaps
```

## Editing content

Until the CMS is connected, content lives in `src/content/*.ts`:

- `site.ts` — menu, footer links, thinkIT championship links
- `events.ts` — event calendar and archive (status is always set by hand)
- `esports.ts` — championship roles, round dates and status, FAQ
- `articles.ts` — news stories (`approved: false` shows a "Draft" label)
- `history.ts` — timeline milestones with sources
- `media.ts` — image register (file, alt text, credit, focal point)

Pages never import these files directly; they go through `src/lib/content.ts`.
When the CMS (Sanity, per doc 03) is connected, only that file changes.

## Esports

The esports page introduces the thinkIT FMU Esports Championship and links to the thinkIT
platform for standings, results and registration (`thinkit` in `src/content/site.ts`).
Nothing from that platform is duplicated here.

## Brand

Palette from "06 — MOSAC Visual Identity & Website Storyboard _ Graphic Review"; type from
"02 — MOSAC Modern Brand Book & Identity System". Tokens are in `src/app/globals.css`.
The logo is an interim wordmark (`src/components/ui/Logo.tsx`) until the current logo is
exported as SVG/PNG.

## If photos look wrong or old

Next.js keeps resized copies of photos in `.next/cache/images`. If a photo is replaced but the old one still
shows, stop `npm run dev`, delete the `.next` folder, start again, and hard-refresh the browser (Ctrl+F5).
To replace a photo, prefer saving it under a **new file name** and updating `src/content/media.ts`.

## Deploying to GitHub Pages

The site is published by GitHub Actions (`.github/workflows/deploy.yml`) on every push to `main`.

One-time setup on GitHub:

1. Push the project to the repository (`main` branch).
2. Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Open the **Actions** tab and wait for "Deploy to GitHub Pages" to finish (about 2 minutes).
   The link appears in the run summary, e.g. `https://<owner>.github.io/mosacWeb/`.

How it works:

- The workflow builds a static version of the site (`STATIC_EXPORT=true` → files in `out/`) and
  publishes it. No server is needed.
- GitHub Pages serves project sites from a sub-folder (`/mosacWeb/`). The workflow reads that from
  GitHub and sets `NEXT_PUBLIC_BASE_PATH`, so links, photos, the logo and calendar files all work there.
  With a custom domain later, the sub-folder becomes empty automatically.
- Pages are exported as folders (`about/index.html`), so refreshing any page works. `404.html` is the
  "Wrong turn?" page. `.nojekyll` stops GitHub from hiding the `_next` folder.
- Search-engine indexing stays off on the preview link.
- Photos are served as the pre-sized web copies (GitHub Pages cannot resize images on the fly).
- Forms: add a repository variable `FORM_ENDPOINT` (Settings → Secrets and variables → Actions →
  Variables) with a public form-service URL when the club confirms one. Until then forms say
  "not connected yet".

Test the static build locally (PowerShell):

```powershell
$env:STATIC_EXPORT="true"; npm run build; npx serve out
```
