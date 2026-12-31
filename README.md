<div align="center">

# Pragadeeswaran K
### AI/ML Engineer · Editorial Portfolio

```
╔═════════════════════════════════════════════╗
║  Editorial engineering + human-centered AI  ║
║  Built for recruiters, engineers & agents   ║
║  Dual-timezone TN (IST) & EDI (GMT/BST)     ║
╚═════════════════════════════════════════════╝
```

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&pause=1600&color=CCFF00&center=true&vCenter=true&width=720&lines=AI%2FML+Engineer+building+human-centered+AI;Next.js+16+%7C+React+19+%7C+Tailwind+4+%7C+App+Router;Editorial+typography+%2B+AI-ready+markdown+routes)](https://git.io/typing-svg)

![Aurora Divider](./public/readme/aurora-divider.svg)

[![Next.js 16](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind 4](https://img.shields.io/badge/Tailwind_CSS_4-38BDF8?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![MIT License](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)](./LICENSE)

![Aurora Divider](./public/readme/aurora-divider.svg)

</div>

---

## ⚡ TL;DR

- **Live**: `https://pragadeeswaran.com`
- **Aesthetic**: Editorial Engineering — warm paper/ink layout with numbered sections (`01`–`11`), hairline rules and muted pastel accents. The homepage reads like an issue of a magazine: a cover (Hero), a back cover/colophon (Footer), and a distinct editorial treatment for every section.
- **Stack**: Next.js 16 (Turbopack) · React 19 · Tailwind CSS 4 · `react-pdf` · Phosphor icons · `next-themes`.
- **Experiences**: Dual TN/Edinburgh live clocks, `60s Pitch` recruiter brief, `⌘K` command palette, interactive `$ help` terminal, "The Register" credentials table with a full-screen PDF viewer, "The Card Catalogue" FAQ, "A Letter to Me" contact form, and GitHub-synced project cards.
- **Agent & SEO Ready**: Native `sitemap.ts` + `robots.ts`, JSON-LD (`Person`, `ProfilePage`, `WebSite`, `BreadcrumbList`), dynamic OG/Twitter cards, `humans.txt`, and structured markdown endpoints (`/llms.txt`, `/llms-full.txt`, `/index.md`, `/projects.md`, `/resume.md`).

```text
Recruiter flow:  Cover (00) + 60s Pitch → About (01) → Experience (05) → Selected Work (06) → /resume → Contact (10)
Builder flow:    Cover (00) → Terminal ($ help) / ⌘K → Stack ledger (03) → GitHub Repos (06) → /api/*
Agent flow:      /llms.txt → /index.md + /projects.md + /resume.md + /llms-full.txt + JSON-LD
```

---

## 🎛️ Editorial Sections & Interactive Surfaces

<p align="center">
  <img src="./public/readme/rocket.svg" width="140" alt="decorative rocket graphic" />
</p>

| Index | Surface | Purpose | Implementation |
| --- | --- | --- | --- |
| `00` | **Hero — The Cover** | Magazine-style cover: issue strip, full-width titleplate, cover story, "In this issue" cover lines, portrait, roles marquee, dual live TN (`IST`) & EDI (`GMT/BST`) clocks, and CTAs | `src/sections/Hero.tsx` |
| `—` | **Affiliations & Terminal** | Institution/program trust bar + interactive Groq-backed `$ help` terminal | `SocialProof.tsx`, `Terminal.tsx`, `/api/terminal` |
| `01` | **About — A Short Profile** | Magazine profile: drop-cap bio, pull quote, fact file, "Between two cities" route strip, vCard download | `About.tsx` |
| `02` | **Research — Field Guide** | Sticky index with dotted leaders + two-column entries for the eight areas of focus | `src/sections/Interests.tsx` |
| `03` | **Stack — The Technical Arsenal** | Editorial stack ledger (click any tool to filter projects) + kinetic ticker | `Skills.tsx` |
| `04` | **Education — Two Diplomas** | Framed diploma panels with circular SVG seals for the M.Sc. and B.Tech | `src/sections/Education.tsx` |
| `05` | **Experience — A Working History** | "The record at a glance" span chart + "The long version" chapters | `src/sections/Experience.tsx` |
| `06` | **Selected Work** | GitHub-synced project cards with language/tag filters, metrics, and pipeline maps | `Projects.tsx`, `ProjectsClient.tsx`, `/projects` |
| `07` | **Credentials — The Register** | Searchable, filterable credentials table with a full-screen PDF viewer (keyboard, zoom, filmstrip) | `Certifications.tsx`, `CertificationViewer.tsx` |
| `08` | **Honors — The Cabinet** | Trophy shelf with custom line-art SVG objects and plaques | `src/sections/Honors.tsx` |
| `09` | **Leadership — The People** | Unit-chart impact wall + "The Stories" rows | `src/sections/Leadership.tsx` |
| `10` | **Contact — A Letter to Me** | Calling card with postage stamp, dual clocks, direct lines, and a ruled-paper letter form | `Contact.tsx`, `/api/contact` |
| `11` | **FAQ — The Card Catalogue** | Index-card stack with a numbered index, prev/next controls and keyboard tabs | `src/sections/Faq.tsx` |
| `—` | **Footer — The Back Cover** | Colophon: closing line, coordinates, imprint card with barcode, navigation, share links, giant wordmark | `src/components/Footer.tsx` |

---

## 🧬 Design DNA

![Glitch Divider](./public/readme/glitch-divider.svg)

> **Design principles**
> 📰 Editorial hierarchy first — serif display headlines paired with tabular monospace indices
> 🎯 High-contrast clarity across light (`#FAFAF7`) and dark (`#0B0B0A`) themes
> ♿ Accessible semantics — landmark structure, keyboard navigation (`⌘K`), and `aria-hidden="true"` marquee clones

| Layer | Specification | Notes |
| --- | --- | --- |
| **Color** | Light paper (`#FBFBFA`) & dark ink (`#0E0E0D`) base, muted pastel green/blue/yellow/red accents | Surface tokens in `src/app/globals.css` |
| **Typography** | **Instrument Serif** (display), **Geist** (sans), **JetBrains Mono** (mono) | Loaded via `next/font/google` in `src/app/layout.tsx` |
| **Layout** | Numbered editorial grid (`01`–`11`), hairline rules (`rule-h`), container-query mastheads | Clean spacing and consistent Title Case & punctuation |
| **Motion** | CSS scroll reveals (`RevealObserver`), marquee loops, `prefers-reduced-motion` aware | No animation library — transform/opacity only |
| **Accessibility** | Skip-to-content link, focus traps on dialogs, `aria-hidden="true"` on cloned marquee tracks, static `/resume` HTML summary | Works cleanly for screen readers, crawlers, and `<noscript>` |

```text
Tone profile:
Minimal ◀──────────●───────── Maximal
Static  ◀──────●───────────── Animated
Playful ◀────────────●─────── Editorial
```

---

## 🏗️ Systems Map

```text
public/
├─ humans.txt                  // Author, stack & dual-location credits
├─ resume.pdf                  // Static downloadable CV
├─ cert-*.pdf                  // Certificate proof PDFs (portfolio + résumé)
└─ logos/                      // Institution & organization marks

src/
├─ app/
│  ├─ page.tsx                 // Homepage composition (sections 00–11 + Footer)
│  ├─ layout.tsx               // Instrument Serif / Geist / JetBrains Mono, metadata, JSON-LD
│  ├─ projects/page.tsx        // Dedicated /projects CollectionPage route
│  ├─ resume/page.tsx          // /resume PDF viewer + crawlable SSR static HTML summary
│  ├─ llms.txt/route.ts        // Concise LLM-readable site index (text/plain)
│  ├─ llms-full.txt/route.ts   // Complete single-file portfolio & CV dump (text/plain)
│  ├─ index.md/route.ts        // Markdown profile, interests, skills & education
│  ├─ projects.md/route.ts     // Markdown featured (4) & archive (1) projects
│  ├─ resume.md/route.ts       // Markdown CV (experience, education, certs, honors)
│  ├─ sitemap.ts               // Native Next.js XML sitemap (/, /projects, /resume, /privacy)
│  ├─ robots.ts                // Native crawl policy allowing search + AI crawlers
│  ├─ opengraph-image.tsx      // Dynamic 1200×630 share cards (+ /projects & /resume OGs)
│  └─ api/
│     ├─ github-og/route.ts    // Cached GitHub repository OG preview proxy
│     ├─ revalidate/route.ts   // On-demand ISR revalidation endpoint (secret-protected)
│     └─ terminal/route.ts     // Origin-gated & rate-limited Groq AI terminal endpoint
├─ sections/                   // Hero, SocialProof, Terminal, About, Interests, Skills,
│                              // Education, Experience, Projects, Certifications, Honors,
│                              // Leadership, Contact, Faq
├─ components/                 // Navbar, CommandPalette, RecruiterModal, DevTerminal,
│                              // Footer, CurrentYear, CertLogo, PdfViewer, ResumeViewer,
│                              // CertificationViewer, ShareLinks, SectionHeading
├─ data/                       // resume.ts (single source) & portfolio.ts (portfolio views)
└─ lib/                        // github.ts, llmsTxt.ts, seo.ts, site.ts, apiSecurity.ts, utils.ts
```

```text
[src/data/resume.ts] ──┬──▶ HTML sections (src/sections/* & /resume SSR summary)
                       ├──▶ JSON-LD schemas (src/lib/seo.ts)
                       └──▶ Markdown endpoints (src/lib/llmsTxt.ts → /llms.txt, /*.md)

[GitHub API] ──▶ src/lib/github.ts ──▶ src/sections/Projects.tsx ──▶ /api/github-og
[Contact Form] ──▶ Web3Forms API ──▶ Inbox
[Terminal Prompt] ──▶ /api/terminal (rate-limited) ──▶ Groq API
```

---

## 🔥 Tech Stack

| Layer | Tools | Why it’s here |
| --- | --- | --- |
| **Framework** | Next.js 16, React 19, App Router | Static/ISR rendering, React Compiler, native metadata & route handlers |
| **Styling** | Tailwind CSS 4, `clsx`, `tailwind-merge` | OKLCH editorial tokens in `src/app/globals.css` |
| **Content** | `src/data/resume.ts` | Single source of truth driving HTML sections, JSON-LD, markdown routes and `resume.tex` |
| **Motion & Visuals** | CSS transitions/keyframes, `IntersectionObserver`, custom SVG | Scroll reveals, marquees, seals, postage stamp, barcode and trophy objects — no animation library |
| **Docs & PDF** | `react-pdf`, `pdfjs-dist`, custom OG templates | Inline résumé and credential PDF viewers with keyboard & zoom controls |
| **AI & SEO Discovery** | `llms.txt`, `*.md` routes, JSON-LD, `sitemap.ts`, `robots.ts` | Machine-readable profile, projects, and CV for search engines and AI agents |
| **Quality & E2E** | TypeScript 5, ESLint 9, Playwright, GitHub Actions | CI runs lint, type-check, production build and smoke/API tests (`.github/workflows/ci.yml`) |
| **Deploy** | Vercel | Edge headers, security headers in `next.config.ts`, and automatic preview builds |

---

## 📟 Launch Checklist

| Task | Command |
| --- | --- |
| Clone repo | `git clone https://github.com/Pragadees15/personal-portfolio.git && cd personal-portfolio` |
| Install deps | `npm ci` |
| Start dev server | `npm run dev` (visit `http://localhost:3000`) |
| Production build | `npm run build` |
| Preview build | `npm start` |
| Lint | `npm run lint` |
| Type-check | `npm run typecheck` |
| Sitemap & robots | Generated natively by `src/app/sitemap.ts` + `src/app/robots.ts` (`/sitemap.xml`, `/robots.txt`) |

```text
Local → Lint-clean → Type-check → Production build → Deploy
   ✅        ✅            ✅              ✅            🚀
```

External setup that lives outside the repo — Vercel env vars, Turnstile,
Web3Forms, DMARC DNS, Search Console change of address and legal review — is
documented in [`docs/operations.md`](docs/operations.md).

---

## 🔐 Environment Blueprint

| Variable | Purpose | Sample |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap & OG images | `https://pragadeeswaran.com` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional — Google Analytics 4 Measurement ID; analytics loads only when set | `G-XXXXXXXXXX` |
| `GITHUB_TOKEN` | Optional token for higher GitHub API rate limits | `ghp_example` |
| `GROQ_API_KEY` | Optional API key enabling AI answers in the dev terminal | `gsk_example` |
| `GROQ_MODEL` | Optional override for the terminal's Groq model | `llama-3.3-70b-versatile` |
| `TERMINAL_API_KEY` | Optional shared secret for server-to-server terminal calls | `your-terminal-secret` |
| `WEB3FORMS_ACCESS_KEY` | Server-only Web3Forms access key for contact-form delivery | `your-web3forms-key` |
| `TURNSTILE_SECRET_KEY` / `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile server secret and public site key; enables token verification on the contact form and AI terminal | `0x…` / `0x…` |
| `OPS_ALERT_WEBHOOK_URL` | Optional Slack/Discord webhook for contact and terminal failure alerts (no PII) | `https://hooks.slack.com/…` |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Strongly recommended Upstash Redis for distributed rate limiting; also accepts Vercel Marketplace `KV_REST_API_URL` / `KV_REST_API_TOKEN`; falls back to per-instance memory | `https://…` / `…` |
| `REVALIDATE_SECRET` | Secret for `/api/revalidate` on-demand ISR endpoint | `your-random-secret` |
| `GOOGLE_SITE_VERIFICATION` | Optional — Google Search Console verification token | `abc123…` |
| `BING_SITE_VERIFICATION` | Optional — Bing Webmaster (`msvalidate.01`) token | `ABC123…` |
| `YANDEX_VERIFICATION` | Optional — Yandex Webmaster verification token | `1234567890…` |

Create `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
GITHUB_TOKEN=ghp_example
GROQ_API_KEY=gsk_example
WEB3FORMS_ACCESS_KEY=your-web3forms-key
TURNSTILE_SECRET_KEY=
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
OPS_ALERT_WEBHOOK_URL=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
REVALIDATE_SECRET=your-random-secret
# Optional search-engine verification (only rendered when set)
GOOGLE_SITE_VERIFICATION=
BING_SITE_VERIFICATION=
YANDEX_VERIFICATION=
```

> Already ignored via `.gitignore`. Keep secrets local.

### Google Analytics

1. Create a Google Analytics 4 property and a Web data stream at [analytics.google.com](https://analytics.google.com/) for `https://pragadeeswaran.com`.
2. Keep **Enhanced measurement** on so page views and client-side navigation are tracked.
3. Copy the **Measurement ID** (starts with `G-`) from **Admin → Data streams → your web stream**.
4. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` in `.env.local` and in Vercel → Project Settings → Environment Variables.
5. Redeploy, open the live site, and check **Reports → Realtime** in Google Analytics.

Without the variable, the analytics script is not loaded.

**Analytics events**

| Event | Fires when | Parameters |
| --- | --- | --- |
| `resume_download` | A résumé download link is clicked | `file_name`, `link_location` |
| `contact_form_submit` | The contact API accepts the submission (client-side; it does not prove inbox delivery) | `form_name`, `form_location` |
| `project_link_click` | A project card or project source link is clicked | `project_name`, `link_type`, `link_url`, `link_location` |
| `social_link_click` | A GitHub or LinkedIn profile link is clicked | `network`, `link_url`, `link_location` |

Register the parameters you want to use in reports as custom dimensions in Google Analytics (**Admin → Custom definitions**).

---

## 📄 License

MIT — see `LICENSE`. Fork, remix, give credit where it helps.
