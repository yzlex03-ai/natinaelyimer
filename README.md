# Natinael Yimer

English and Amharic portfolio for natinaelyimer.com, built with React, TypeScript, Vite and Tailwind CSS. Production pages contain the full text before the interactive application hydrates.

## Run locally

Use Node 22.13 or newer. Node 24 was used during development.

```sh
npm ci
npm run dev
```

For the production build and checks, run the following commands from the project root.

```sh
npm run lint
npm test
npm run build
npm run check:build
npm run preview
```

The main page is at `/` and the Amharic edition is at `/am/`. The generated `dist/` folder can be served by a static web host with directory index support. Serve it at the root of the site. The release uses no application server, database, API keys or remote font requests.

## Content

| File | Edit here |
| --- | --- |
| `src/data/profile.ts` | Bilingual introduction, biography, contact and labels |
| `src/data/projects.ts` | YZlex case study and VisitGofa |
| `src/data/experience.ts` | Two published articles and translated course notes |
| `src/data/socialLinks.ts` | Personal links and separate YZlex channels |
| `src/data/courses.json` | Training titles, dates and preview filenames |
| `src/index.css` | Typography, layouts, theme colors and motion preferences |
| `scripts/prerender.tsx` | Language pages, search metadata and sharing previews |

The local theme preference uses `ny-portfolio-theme`. Older fragment links are retained on the corresponding About subsections. Visitors choose when to play the two videos. The spoken introduction includes English open captions, WebVTT captions and a bilingual transcript.

## Photography and training

Keep only approved web exports in `public/media/`. The portrait uses the owner's uploaded photograph with a new studio background. The animated engraving is a canvas layer behind a masked portrait. The sharing card is a capture of the website. Both videos use original footage. The event image indicates attendance. The training gallery contains excerpts without verification numbers. Keep full certificates, personal records, unedited media and unreviewed project files outside the public tree.

The longer name printed on the TryHackMe certificate is intentional. The full-page training summary is in English. External profiles may require sign-in. The font licenses are in `public/fonts/`.

## YZlex tour and CV

The five-step demo at `/#demo` follows a public research session from the homepage through the legal library to Article 7 of the Startup Proclamation. The two language tabs are captured views. Visitors can use the markers, arrow keys, step controls or enlarged view. The link beneath the controls opens the actual YZlex page. This site makes no authenticated requests to YZlex and runs no legal queries.

When YZlex changes, update the public screenshots in `public/media/demo/`, then check the relative marker locations and destination URLs in `src/data/tour.ts`. Keep captures signed out and omit personal records. The source document in this example is marked for review in YZlex.

The VisitGofa map images (`VisitGofa-Map-EN.jpg` and `VisitGofa-Map-AM.jpg` in the same folder) are captures of the light map drawing on its `/map` page. Retake them, and recheck the guide count and features in `src/data/projects.ts`, when VisitGofa changes.

Edit the skills in `src/data/skills.ts`, the education and role list in `src/components/About.tsx`, and replace the English CV at `public/media/Natinael-Yimer-CV.pdf` when roles or dates change. The two films load on demand. The introduction is a 10-second bilingual edit with noise reduction. The on-location clip is deliberately silent.

Use `npm run check:build` after building both pages and before pushing to the production branch. The deployed artifact is `dist/`.
