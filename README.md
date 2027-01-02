# Huntay AzerTürk - Software Architect | AI Transformation

A modern, bilingual (English & Turkish) personal landing page and CV portfolio built with Next.js 16 (App Router) and Tailwind CSS 4.

## Features

- **Bilingual (i18n):** Full English and Turkish support using `next-intl`.
- **Theming:** Dark ("Bare Metal") and Light ("Corporate") modes using `next-themes`.
- **Responsive Design:** Fully optimized for mobile, tablet, and desktop viewing.
- **Performance:** Statically generated pages (SSG) with optimized fonts and layouts.
- **Turkish on first visit:** Visitors who open `/` from Türkiye (`cf-ipcountry`) or with a Turkish browser are redirected to `/tr` (`lib/turkish-visitor.ts`, called from `middleware.ts`). The language picked in the header always wins; every other URL keeps its own language.
- **Brand:** the consulting brand is Huntay Soft (`siteConfig.brandName`: header, footer, legal pages, JSON-LD `alternateName`); the person stays Huntay AzerTürk (`siteConfig.name`). The public address `huntay@huntaysoft.com` comes only from `siteConfig.contactEmail`. `huntaysoft.com` redirects to `/tr` (Cloudflare redirect rule, 301 since 30 Dec 2026); `www` and plain `http` go to `https://huntayazerturk.com` with the path kept (rule "Tek adres" in the huntayazerturk.com zone).
- **Logo:** `components/layout/brand-mark.tsx` (header) and `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png` use the same mark: an "H" drawn as a Bosphorus bridge (towers, road and a cyan cable; sizes up to 48 px use a simplified cable). Icon colours: `#070A0F`, `#F1F5F9`, `#22D3EE`. `public/icons/` holds the same mark as a full square for the AI directory listings, and `lib/mcp/brand-logo.ts` is the embedded copy in the assistant's profile card. The portrait is not used in the assistants (LinkedIn, YouTube and Contra keep it).
- **SEO & AEO Ready:** Metadata with canonical + hreflang (incl. `x-default`), per-locale Open Graph images (`app/[locale]/opengraph-image.tsx`), sitemap with language alternates, robots.txt (AI crawlers explicitly allowed), `/llms.txt`, a visible FAQ section, and a Person + WebSite + ProfilePage + FAQPage JSON-LD graph — all generated from the same `data/*` sources. Update `siteConfig.contentUpdatedAt` in `lib/site.ts` whenever content changes.
- **Site mode:** `SELLING_ENABLED` in `lib/site-mode.ts` is `true` since 24 Dec 2026: the site sells AI transformation and software architecture. With `false` the site becomes a plain résumé (no links to services, packages, booking, assessments or the assistant; those pages stay reachable but `noindex`); the copy in `messages/*.json` is written for the selling mode.
- **Services:** two visible services, `ai-agents` (AI transformation, `data/service-ai-transformation.ts`) and `software-architecture` (`data/service-software-architecture.ts`), listed by `pillarSlugs` in `data/catalog.ts`. The older cloud, security, CTO, IoT and microservices pages stay in `data/services.ts` as `hiddenServiceSlugs`: not listed, not in the sitemap or the Markdown pages, `noindex`.
- **Packages:** groups and packages are in `data/packages/current.ts`, retired ones in `data/packages/archive.ts` (always inactive). The live list is read from D1 and can be edited in `/admin`. **Releasing a new list:** change `current.ts` and give `PACKAGE_RELEASE` a new value; `lib/packages.ts` writes the list to D1 once on the first request and remembers the release in `site_meta`, so later edits in `/admin` are not overwritten. Price `0` means "on request".
- **Guides:** `/guides/<slug>` pages answer one customer question each, in two groups (`topic`): `manufacturing` (after-sales service, dealers, quotes, export customers, order status; also linked from the home page) and `basics` (what AI transformation is, what it costs, part-time architect). Sources are in `data/guides/sources.ts` and listed on the page and in the JSON-LD `citation`; a number is written only if it is in its source. The counts of manufacturers' websites come from our own reading (12 Nov – 30 Dec 2026). One file per guide in `data/guides/`, listed in `data/guides/index.ts`, which feeds the footer hub, service pages, sitemap, `/llms.txt`, Markdown versions and MCP search. The `answer` field must answer the question directly in 2–3 sentences. Prices are written as `{price:<package id>}`: pages fill them from D1, text versions from `data/packages/current.ts`, so after a lasting price change in `/admin` update `current.ts` too. Structured data is in `lib/seo-guides.ts`. The model benchmark of 30–31 December 2026 (`/guides/bilge-9b-base-benchmark-2026`, Bilge-9B-base against five open 8–9B base models) takes its figures from `data/research/bilge-benchmark.ts`; the numbers come from `results/summary.json` in the public repository `Huntay-Azer-Turk/bilge-llm-benchmark`, and the downloadable table is `public/data/bilge-9b-base-benchmark-2026.csv`. The grounding verifier page of 2 January 2027 (`/guides/turkish-grounding-verifier-4b`, a fine-tuned Qwen3.5-4B that labels a Turkish claim as supported, contradicted or insufficient) keeps its tables in the guide file itself; the numbers come from `results/blind/SUMMARY.md` and `docs/REPORT.md` in the public repository `Huntay-Azer-Turk/tr-grounding-verifier`. Figures: a bar chart can spotlight one row (`emphasis`; the other bars turn grey), a table can left-align its text columns (`textColumns`), tint one row (`emphasisRow`) and keep row titles on one line (`rowTitlesOnOneLine`). A new guide needs its share images: with the site running, fetch `/api/og/<lang>/guide-<slug>` into `public/og/<lang>/` (or run `npm run og:export`).
- **Images:** `public/images/*.webp` are made with Google Flow (Nano Banana). Style: dark architecture photography, near-black background, a single turquoise line of light; no people, devices, icons or text. The hero image is hidden in the light theme. There is no portrait on the site or the share images (since 24 Dec 2026). The same photo is the backdrop of the share images (`lib/og-backdrop.ts`) and of the covers on LinkedIn, YouTube, Contra and Google Business Profile.
- **Demo video:** the Turkish home page (`#assistants`) and `/tr/assistant` show a 46-second vertical video of the assistant working in ChatGPT and Claude. Files are in `public/videos/`, listed per language in `data/assistant-demo.ts`; a language without a video keeps the example chat. Only the cover loads with the page, the video file is requested on click (`components/interactive/click-to-play-video.tsx`). `worker.mjs` (the Workers entry point, a thin wrapper around the OpenNext worker) answers HTTP Range requests for `/videos/*.mp4`: static assets ignore them, and Safari on iPhone asks for videos in parts. The files are cached for 30 days, so a new cut needs a new file name. The LinkedIn cut has a different last screen ("links in the comments") and must not be used here.
- **Copy rules:** "we" on the home, services, packages and booking pages; "I" only on `/about`. One results claim everywhere (30–60%, past tense). No technical terms or CV numbers in the home page examples, which are told as before / after (`before` in `data/caseStudies.ts`). Side projects and early jobs are hidden through `siteCaseStudies` and `siteExperience`. Experience dates must match LinkedIn.
- **Booking:** `/book` embeds the Cal.com calendar (30 min, Google Meet, Mon–Fri 10:00–18:00 Istanbul): `cal.com/huntay/intro-call` in English and `cal.com/huntay/tanisma-gorusmesi` in Turkish (Turkish interface, time zone locked to Istanbul), set by `calUsername` / `calEventSlug` / `calEventSlugTr` in `lib/site.ts`. The 12/24-hour format follows the visitor's browser; Cal.com has no setting for it; with an empty username it falls back to `bookingEmbedUrl` / `bookingUrl` or WhatsApp and email requests. Search Console / Bing verification codes go in `googleSiteVerification` / `bingSiteVerification`.
- **AI assistants (MCP):** `app/mcp/route.ts` serves a remote MCP server at `https://huntayazerturk.com/mcp` (Streamable HTTP, stateless, no auth), documented at `/assistant`. Tools: `get_availability`, `book_intro_call` (live via the public Cal.com API, no API key), `list_services` (optionally ranked by a described need), `get_service`, `get_profile`, and `search` / `fetch` over the site content (ChatGPT deep-research compatible). MCP Apps clients render an in-chat card (`lib/mcp/widget.ts`). Tool descriptions are intentionally neutral and Huntay-specific so the server meets the Claude and ChatGPT directory policies. It is listed in the official MCP Registry as `com.huntayazerturk/assistant` (`server.json`; domain verified via `/.well-known/mcp-registry-auth`).
- **Agent readiness:** `/llms.txt`, `/llms-full.txt`, Markdown versions of pages for `Accept: text/markdown` (middleware), `robots.txt` with Content Signals, and `/.well-known/` discovery files: MCP server card, API catalog (RFC 9727), agent skills index, MCP Registry and ChatGPT domain verification.
- **Analytics:** Google Analytics 4 and Microsoft Clarity load only after cookie consent (`components/analytics/consent-manager.tsx`), so they undercount visitors who refuse or ignore the banner; Cloudflare Web Analytics counts page views without cookies. They run only on the live domain, not on preview or local addresses (`lib/measurement-scope.ts`). **Own devices:** opening `/admin` once in a browser stops measuring that browser; the button there turns it back on. Do it once on every computer and phone. Event names carry the channel, because the dashboards list names only: `contact_click_phone`, `contact_click_whatsapp`, `contact_click_email`, `contact_click_linkedin`, `cta_click_book` (`lib/click-event.ts`), and `generate_lead` for a completed booking. A phone click does not prove a call was made.
- **CV Download:** Direct download link for the latest PDF CV with correct Content-Disposition headers.

## Tech Stack

- Framework: [Next.js 16](https://nextjs.org/) (App Router)
- Styling: [Tailwind CSS 4](https://tailwindcss.com/)
- Icons: [Lucide React](https://lucide.dev/)
- Internationalization: [next-intl](https://next-intl-docs.vercel.app/)
- Theming: [next-themes](https://github.com/pacocoursey/next-themes)
- Fonts: Geist & Geist Mono

## Development

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment

The project is configured for a standalone output, making it easy to deploy via Docker or directly to Vercel.

```bash
# Build for production
npm run build

# Start production server
npm start
```

## MCP server and the Claude / ChatGPT directories

The server is listed in both directories. Tool names, descriptions and input schemas are kept as reviewed (`MCP_FROZEN_SERVICE_SLUGS` in `data/catalog.ts`); only the returned content changes with the site, so an update needs just a deploy.

- `software-architecture` is not in the reviewed `get_service` enum. `mcpSlugFor()` therefore announces it as `microservices-modernization`, and `resolveMcpService()` maps that and every other hidden slug to a visible service.
- `get_service` appends the current packages and prices from D1 (`packageLines()` in `lib/packages.ts`).
- Response language (`lib/mcp/language.ts`): the assistant's `language` argument wins; if it is missing, the user's text, then ChatGPT's `openai/locale` and country hints decide.
- Directory links live in `lib/site.ts` (`chatgptAppUrl`, `claudeAppUrl`) and are shown by `components/assistant-links.tsx` on the home page (`#assistants`), `/book` and `/assistant`. Text only, no logos: OpenAI asks plugin owners to use words instead of its logo, and Anthropic requires permission.
- The directory listings themselves (description, screenshots, example prompts) are not read from the server. ChatGPT: bump `version` in `integrations/chatgpt-plugin/plugin.json`, upload a new ZIP and submit it for review. Claude: edit the listing at claude.ai/directory/manage; the live listing stays up while the edit is reviewed.
- To change a tool name, description or schema: update the enum, drop the alias, test with the MCP inspector and re-submit to both directories.
