# Girish Kumar Gupta — BIM Engineer Portfolio

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000 (placeholders visible in dev)
npm run build    # production build check
```

## Editing content

All text and data live in `src/content/`. Components never need editing for content changes.

| File | What it controls |
| --- | --- |
| `site.ts` | Name, titles, email, LinkedIn, CV path, photo, hero text, stats, About, nav |
| `skills.ts` | Software toolbelt and skill groups |
| `services.ts` | Service cards |
| `projects.ts` | Projects + detail pages (`/projects/<slug>`) |
| `experience.ts` | Experience timeline |
| `credentials.ts` | Education, certifications, training |
| `why.ts` | "Why work with me" cards |

Values beginning with `TODO` are hidden in production and highlighted in development.

### Assets
- **Photo:** `public/images/profile.jpg` → set `photo: "/images/profile.jpg"` in `site.ts`.
- **CV:** replace `public/cv/Girish_Kumar_Gupta_Resume.pdf`.
- **Project images:** `public/images/projects/<slug>/cover.jpg` → set `cover` (and optional `gallery`) in `projects.ts`. Until then a captioned schematic illustration is shown.

## Contact form
`POST /api/contact` sends via [Resend](https://resend.com) when `RESEND_API_KEY` is set (see `.env.example`). Without it, the form opens the visitor's email client with the message pre-filled, so it always works.

## Deploy to Vercel
1. Push this repo to GitHub.
2. Import it in Vercel (framework auto-detected: Next.js, no extra config).
3. Add env vars: `NEXT_PUBLIC_SITE_URL`, and optionally `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
