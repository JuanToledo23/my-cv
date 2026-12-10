# juantoledo.com.mx

Personal site of Juan Alberto Toledo Tello. One page per locale: `/` (English) and `/es` (Spanish).

**Stack:** Next.js 16 (App Router, Server Components), React 19, Tailwind CSS v4, TypeScript, Resend for the contact form, deployed on Vercel.

**Content:** all copy lives in `content/en.ts` and `content/es.ts`, typed by `content/types.ts`. Components receive content as props and contain no copy. To add a screenshot or repository link to a case, add `media` or `links` to it in both files.

**Design tokens:** `app/globals.css` (`@theme`), one light theme. `lib/site.ts` repeats the palette for the generated OG image and icons.

**Motion:** GSAP (ScrollTrigger, SplitText) and Lenis. Shared setup and tokens in `lib/motion/`; each effect is a small client component in `components/motion/`. Everything is readable without JavaScript and static under `prefers-reduced-motion: reduce`.

**Run locally** (Node 22, see `.nvmrc`):

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm run lint
npm run a11y    # axe check on both routes (once: npx playwright install chromium)
```

The contact form needs `RESEND_API_KEY` in `.env` (and in the Vercel project settings). CV PDFs are served from `public/cv/`.
