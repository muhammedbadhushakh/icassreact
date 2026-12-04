# Ilahia College of Arts & Science — Next.js site

Next.js 16 (App Router) + React 19 + TypeScript, converted from the original static HTML site.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

| Path | What it is |
| --- | --- |
| `app/layout.tsx` | Root layout: top bar, sticky header, news marquee, footer, fonts, global CSS |
| `app/page.tsx` | Home (hero slider + sections) |
| `app/<section>/page.tsx` | Top-level pages (about, academics, students, contact, …) |
| `app/<section>/<page>/page.tsx` | Sub-pages (about/history, iqac/ssr, resources/labs, …) |
| `app/departments/<dept>/page.tsx` | The 10 department pages |
| `app/departments/[slug]/page.tsx` | All 59 faculty profiles, generated from `lib/faculty.ts` |
| `components/` | `Header` (dropdowns + mobile menu), `HeroSlider` (GSAP), `PageHero`, `SubpageLayout`, `FacultySection`, `FacultyProfile`, `EnquiryForm`, … |
| `lib/nav.ts` | Navigation + news marquee items (single source for menus and sidebars) |
| `lib/faculty.ts` | Departments and faculty data |
| `lib/hero-slides.ts` | Home hero slides |
| `styles/` | The original stylesheets (`main.css` is compiled Tailwind v4 output) |
| `public/assets/` | Logos and campus images |

## Notes

- URLs are now clean (`/about/history`); old `*.html` URLs redirect permanently.
- `styles/main.css` is the original *compiled* Tailwind output, so utility classes that were not used in the old site do not exist. To add new Tailwind classes, set up Tailwind in the project and move the custom `ic-*` rules into your own CSS.
- Most images are hot-linked from `icas.ac.in` and similar hosts, as in the original, using plain `<img>` tags.
- The enquiry form on `/contact` has no backend (the original had none either); submitting opens the visitor's email client with the enquiry pre-filled.
- Faculty profile text is generated from a template; add per-person details by extending the `Faculty` type in `lib/faculty.ts`.
"# icasreact" 
"# icassreact" 
