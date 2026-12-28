# CultureLens AI

**Travel with context.** CultureLens AI is a cultural travel companion for exploring Indian destinations through heritage stories, local food, cultural etiquette, trip planning, nearby places and craft traditions. The app combines an existing Next.js experience with server-side Gemini routes, OpenStreetMap discovery and optional Supabase-backed account features.

> **Project status:** Hackathon-ready MVP. Real nearby place search and the craft-story Gemini route were exercised during development. GPS success on a physical device has not been verified. Artisan listings and workshop inquiries are explicitly sample/demo experiences.

## Table of contents

- [Why CultureLens](#why-culturelens)
- [What the project does](#what-the-project-does)
- [Implemented features and status](#implemented-features-and-status)
- [GPS-powered Hidden Gems](#gps-powered-hidden-gems-discovery)
- [Local Artisan Connect](#local-artisan-connect)
- [Voice Tour, Budget Planner and Heritage Scanner](#voice-tour-budget-planner-and-heritage-scanner)
- [What makes it different](#what-makes-it-different)
- [Technology stack](#technology-stack)
- [Architecture and workflow](#architecture-and-workflow)
- [Routes and API integrations](#routes-and-api-integrations)
- [Supabase and data model](#supabase-and-data-model)
- [Project structure](#project-structure)
- [Requirements](#requirements)
- [Windows installation](#windows-installation)
- [Environment variables](#environment-variables)
- [Run locally](#run-locally)
- [Build and test](#build-and-test)
- [Deploy to Vercel](#deploy-to-vercel)
- [Screenshots and demo](#screenshots-and-demo)
- [GPS and external services](#gps-and-external-services)
- [Security and privacy](#security-and-privacy)
- [Known limitations and troubleshooting](#known-limitations-and-troubleshooting)
- [Roadmap](#roadmap)
- [Hackathon impact and scaling](#hackathon-impact-and-scaling)
- [Credits and license](#credits-and-license)

## Why CultureLens

Travel discovery often stops at a landmark list. Visitors can miss the history behind a place, the communities sustaining its traditions, and the everyday cultural experiences around it. CultureLens brings those layers into one responsive app and lets people choose between AI-generated guides, real map data, and practical travel tools.

## What the project does

CultureLens offers a destination discovery experience and focused tools for planning and cultural learning. A visitor can browse places, request a cultural guide, explore nearby OpenStreetMap features, use an in-browser budget calculator, listen to a text-to-speech tour, or try an illustrative artisan profile and craft-story flow.

The project objectives are to:

1. Give cultural context alongside destination discovery.
2. Make nearby heritage and cultural places searchable without hardcoded user coordinates.
3. Keep Gemini credentials on the server.
4. Make demo content and unverified information visible to visitors.
5. Leave a path for authenticated saved trips, favorites and travel history through the existing Supabase schema.

## Implemented features and status

| Feature | Implementation | Current status |
| --- | --- | --- |
| Destination discovery | Search, category filters, cards and grid/list views at `/explore` | Implemented; browsing checked in the existing app |
| AI trip planner | Gemini-backed `/api/ai/trip-planner` route and saved-trip UI | Implemented; not independently live-tested in this README pass |
| Cultural DNA, etiquette, food and heritage | Existing Gemini-backed feature pages and API routes | Implemented; live provider status depends on the configured key/model |
| GPS Hidden Gems | Browser Geolocation, Nominatim search, Overpass data and Leaflet map | Manual live search tested; click-only permission and denied state tested; physical GPS success pending |
| Local Artisan Connect | Four labeled sample profiles, craft and destination filters, modal profile details | UI implemented and browser-checked; profile data is illustrative, not a real directory |
| AI craft story | Server-side Gemini route for craft history, significance, techniques and regional context | Live API request succeeded during development; availability depends on Gemini account quota/model access |
| Workshop inquiry | Required-field form and demo confirmation | Client validation tested; no inquiry is sent or saved and no booking is made |
| Voice Tour Guide | Gemini text guide plus browser Speech Synthesis; built-in sample tours | Source implemented; live generation and device voice playback not verified here |
| Budget Planner | Client-side INR estimate and budget comparison | Source implemented; no external pricing feed or booking connection |
| Heritage Scanner | Landmark text or image submitted to Gemini through a server action | Source implemented; live image recognition was not verified here |
| Accounts and saved data | Supabase Auth, profiles, saved trips, favorites and history | Wired in source; this session did not verify a live user account or database writes |

No feature should interpret an artisan sample as a verified person, GPS result, available workshop or booking.

## GPS-powered Hidden Gems Discovery

Open [`/explore/hidden-gems`](src/app/explore/hidden-gems/page.tsx) and either:

- Choose **Discover Near Me**. Only that click calls the browser Geolocation API. The resulting latitude and longitude go to the server-side nearby places route.
- Enter a city or landmark and choose **Search places**. The server geocodes the destination with OpenStreetMap Nominatim and uses those returned coordinates for discovery.

The app queries OpenStreetMap Overpass for mapped heritage places, monuments, museums, attractions, marketplaces and places of worship. Results include the OSM name, mapped category, approximate straight-line distance, description where available, optional image/Wikimedia metadata, map marker and a directions link. **Similar places** are nearby results with the same mapped category. The category selector filters the returned set.

The Leaflet map uses OpenStreetMap tiles. Map markers represent returned OSM features; they are not generated by Gemini. OSM coverage and tags vary by location. An OSM listing is not a guarantee that a place is open or accessible.

### Hidden Gems verification

- A live manual search for **Jaipur, India** returned 96 named OSM results through the app’s Nominatim and Overpass routes.
- The browser rendered 96 result cards and 96 markers; selecting the Heritage filter reduced the shown set to 75 in that run.
- One returned distance was independently recalculated with the Haversine formula and matched the API calculation to the precision tested.
- A browser check observed zero geolocation calls before the button click and one call after. The denied-permission message was verified.
- A successful GPS fix is **not verified** because this development browser has no real device location signal. No simulated coordinates were used as a successful GPS test.

## Local Artisan Connect

Open [`/explore/local-artisans`](src/app/explore/local-artisans/page.tsx). The page includes four subfeatures:

1. **Nearby artisan discovery (sample):** Search the sample set by destination and filter by block printing, pottery, handloom weaving or miniature painting. These cards are not retrieved from a real artisan directory or GPS.
2. **Artisan profiles (sample):** Each card opens a responsive profile dialog with craft, sample location, sample years of experience and biography. Sample names and bios are illustrative, not verified people. Images are illustrative craft photographs, not authenticated portraits of those sample profiles.
3. **AI craft stories:** **Discover craft story** sends a bounded craft and region request to `POST /api/ai/craft-story`. Gemini is asked for history, cultural significance, traditional techniques and regional importance, with instructions to avoid inventing specific artisans or lineage details. The page shows loading/error states and does not display a fabricated fallback as a successful response.
4. **Workshop inquiry (demo):** The form validates visitor name, email, workshop and preferred date. The repository has no workshop inquiry table or booking service, so a successful form message means only that browser-side validation passed. Data is neither sent nor persisted.

Responsive layouts, sample-profile filtering, profile dialog, required-field validation and the demo confirmation were exercised in a browser. The inquiry is not a real booking workflow.

## Voice Tour, Budget Planner and Heritage Scanner

These tools live in the existing **Choose your kind of discovery** section on `/explore`; they are not separate routes.

- **Voice Tour Guide:** Enter a landmark and request a Gemini-generated bilingual guide, or select one of the built-in sample tours. Speech playback uses the browser’s Web Speech/Speech Synthesis API, so voice availability and pronunciation depend on the device. Sample tours can be read/listened to without a Gemini key. A sample tour is clearly labeled.
- **Budget Planner:** A local INR calculator estimates accommodation, meals and local travel from visitor inputs and compares the result with a budget limit. It does not fetch live rates or reserve travel.
- **Heritage Scanner:** Select or capture an image, or enter a landmark name, then submit it to the `getGuide` server action backed by Gemini. Image input is size/type checked in code. It requires working Gemini configuration and was not live-tested in this verification pass.

## What makes it different

- Cultural context and practical planning tools share one destination-focused interface.
- Nearby discovery uses real OSM features and browser coordinates instead of AI-invented place pins.
- GPS permission is requested only after an explicit click, with manual search as a fallback.
- Artisan examples and demo-only inquiry behavior are called out in the UI.
- The stack stays small: existing Next.js, Gemini, Supabase and Leaflet dependencies are reused.

## Technology stack

| Technology | Role in this repository |
| --- | --- |
| Next.js 16 App Router | Pages, layouts, server actions and API route handlers |
| React 19 and TypeScript 5 | Interactive UI and typed application code |
| Tailwind CSS 4 | Responsive styling and the emerald/forest/gold design system |
| Framer Motion | Page, card, modal and tool animations |
| Lucide React | Interface icon set |
| `@google/genai` | Server-side Gemini text generation and landmark image requests |
| Supabase JS and `@supabase/ssr` | Auth/session helpers and account-related database access |
| Leaflet and React Leaflet | Interactive map and OSM markers |
| Nominatim and Overpass APIs | OSM destination geocoding and nearby map features; no project API key is used |
| OpenStreetMap raster tiles | Map background tiles and mapping data attribution |
| Vitest, Testing Library and jsdom | Unit/component/integration test tooling present in the repository |
| Playwright | Desktop and mobile Chromium end-to-end test tooling |
| Vercel | Supported Next.js deployment target; no deployment was performed for this README |

Versions are recorded in [`package.json`](package.json) and [`package-lock.json`](package-lock.json).

## Architecture and workflow

```mermaid
flowchart LR
  B[Browser: Next.js and React] -->|Feature requests| N[Next.js route handlers / server actions]
  B -->|User clicked GPS: lat/lng| P[Nearby Places API]
  N -->|Gemini requests; server key| G[Google Gemini]
  N -->|Destination query| O[Nominatim]
  P -->|Coordinates and Overpass query| V[OpenStreetMap Overpass]
  B -->|Map tiles| T[OpenStreetMap tile service]
  N -->|Authenticated account operations| S[Supabase Auth and Postgres]
  B -->|Leaflet rendering| M[Interactive culture map]
```

Typical nearby-search flow:

1. The visitor either clicks the GPS button or submits a destination.
2. GPS coordinates are read by the browser after that click; manual text is geocoded server-side.
3. The browser calls `GET /api/places/nearby` with coordinates.
4. The Next.js server queries Overpass, calculates straight-line distances and returns named OSM results.
5. The browser renders result cards, category filters and Leaflet markers. Directions open a map-provider URL in a new tab.

Typical AI flow:

1. A page sends structured user input to a Next.js route/server action.
2. Server code validates or bounds input and reads `GEMINI_API_KEY` from the server environment.
3. `@google/genai` calls the configured model and returns either content or a handled error.
4. UI loading/error components show request state; no fake generated result is used on provider failure.

## Routes and API integrations

### Page routes

| Route | Source | Purpose |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Landing page |
| `/explore` | `src/app/explore/page.tsx` | Destination discovery and travel tools |
| `/explore/trip-planner` | `src/app/explore/trip-planner/page.tsx` | AI itinerary builder |
| `/explore/cultural-dna` | `src/app/explore/cultural-dna/page.tsx` | Culture overview generator |
| `/explore/cultural-etiquette` | `src/app/explore/cultural-etiquette/page.tsx` | Etiquette guidance |
| `/explore/food-trail` | `src/app/explore/food-trail/page.tsx` | Food trail generator |
| `/explore/heritage-story` | `src/app/explore/heritage-story/page.tsx` | Heritage storytelling |
| `/explore/hidden-gems` | `src/app/explore/hidden-gems/page.tsx` | OSM nearby discovery and AI destination guide |
| `/explore/local-artisans` | `src/app/explore/local-artisans/page.tsx` | Sample artisan profiles, Gemini craft story and demo inquiry |
| `/explore/map` | `src/app/explore/map/page.tsx` | Existing culture map experience |
| `/auth/login`, `/auth/signup`, `/auth/forgot-password`, `/auth/reset-password` | `src/app/auth/*/page.tsx` | Authentication pages |
| `/dashboard`, `/profile`, `/settings` | `src/app/*/page.tsx` | Account, saved-content and settings pages |
| `/about`, `/contact`, `/privacy`, `/terms` | `src/app/*/page.tsx` | Information, contact and policy pages |

### Route handlers and server action

| Method and path | Purpose | External dependency |
| --- | --- | --- |
| `POST /api/ai/trip-planner` | Generate trip itinerary | Gemini |
| `POST /api/ai/cultural-dna` | Generate cultural overview | Gemini |
| `POST /api/ai/cultural-etiquette` | Generate etiquette guidance | Gemini |
| `POST /api/ai/food-trail` | Generate food recommendations | Gemini |
| `POST /api/ai/heritage-story` | Generate heritage story | Gemini |
| `POST /api/ai/hidden-gems` | Generate destination-oriented AI guide | Gemini; this content is distinct from verified OSM map results |
| `POST /api/ai/craft-story` | Generate bounded craft and regional context | Gemini |
| `GET /api/geocode?q=...` | Resolve a destination search | Nominatim |
| `GET /api/places/nearby?lat=...&lng=...` | Return OSM features with distances and tags | Overpass |
| `GET`, `POST /api/user/favorites` | Read/create authenticated favorites | Supabase |
| `GET`, `POST /api/user/history` | Read/create authenticated feature history | Supabase |
| `GET`, `POST /api/user/saved-trips` | Read/create authenticated saved trips | Supabase |
| `GET`, `PATCH /api/user/profile` | Read/update authenticated profile | Supabase |
| `getGuide(FormData)` in `src/app/explore/guide-action.ts` | Generate a voice tour or inspect an uploaded landmark photo | Gemini; a Next.js server action, not an `/api` route |

## Supabase and data model

Supabase Auth is wrapped with `@supabase/ssr`. Authenticated account routes use the cookie-aware server client and derive the user from the active session. The checked-in [`supabase/schema.sql`](supabase/schema.sql) defines these tables:

| Table | Current use |
| --- | --- |
| `profiles` | Auth-linked profile, name, avatar, bio and culture preferences |
| `saved_trips` | Authenticated saved itineraries |
| `favorites` | Authenticated saved feature results |
| `trip_history` | Authenticated feature request history |

Row Level Security is enabled in the schema for those tables. The current schema has **no artisan directory, workshop, inquiry or booking table**. The Local Artisan Connect inquiry form therefore does not call Supabase. A server admin-client helper exists, but the current artisan flow does not use a service-role write.

Supabase configuration is present in the local environment, but no live account sign-in, RLS policy behavior or database insert was verified during this README pass. A Supabase project must have the SQL schema and matching Auth settings applied before account persistence can work in a deployment.

## Project structure

```text
.
├── artifacts/screenshots/
│   ├── cultural-map-desktop.png
│   ├── explore-desktop.png
│   ├── home-desktop.png
│   ├── home-mobile.png
│   ├── login-desktop.png
│   └── trip-planner-desktop.png
├── e2e/
│   ├── ai-recommendation.spec.ts
│   ├── dashboard.spec.ts
│   ├── error-handling.spec.ts
│   ├── favorites.spec.ts
│   ├── helpers.ts
│   ├── landing-page.spec.ts
│   ├── login.spec.ts
│   ├── navigation.spec.ts
│   ├── responsive.spec.ts
│   ├── save-trip.spec.ts
│   └── search-flow.spec.ts
├── public/
│   ├── images/
│   │   ├── ATTRIBUTION.md
│   │   ├── hampi.jpg
│   │   ├── indore.jpg
│   │   ├── jaipur.jpg
│   │   ├── kerala.jpg
│   │   ├── taj-mahal-hero.jpg
│   │   ├── udaipur.jpg
│   │   └── varanasi.jpg
│   ├── manifest.json
│   ├── robots.txt
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── ai/
│   │   │   │   ├── craft-story/route.ts
│   │   │   │   ├── cultural-dna/route.ts
│   │   │   │   ├── cultural-etiquette/route.ts
│   │   │   │   ├── food-trail/route.ts
│   │   │   │   ├── heritage-story/route.ts
│   │   │   │   ├── hidden-gems/route.ts
│   │   │   │   └── trip-planner/route.ts
│   │   │   ├── geocode/route.ts
│   │   │   ├── places/nearby/route.ts
│   │   │   └── user/
│   │   │       ├── favorites/route.ts
│   │   │       ├── history/route.ts
│   │   │       ├── profile/route.ts
│   │   │       └── saved-trips/route.ts
│   │   ├── auth/
│   │   │   ├── callback/route.ts
│   │   │   ├── forgot-password/page.tsx
│   │   │   ├── login/page.tsx
│   │   │   ├── reset-password/page.tsx
│   │   │   └── signup/page.tsx
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── explore/
│   │   │   ├── cultural-dna/page.tsx
│   │   │   ├── cultural-etiquette/page.tsx
│   │   │   ├── food-trail/page.tsx
│   │   │   ├── heritage-story/page.tsx
│   │   │   ├── hidden-gems/page.tsx
│   │   │   ├── local-artisans/page.tsx
│   │   │   ├── map/page.tsx
│   │   │   ├── trip-planner/page.tsx
│   │   │   ├── guide-action.ts
│   │   │   ├── loading.tsx
│   │   │   ├── page.tsx
│   │   │   └── travel-tools.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── profile/page.tsx
│   │   ├── settings/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── terms/page.tsx
│   │   ├── favicon.ico
│   │   ├── error.tsx
│   │   ├── loading.tsx
│   │   ├── not-found.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── ai/{ai-error,ai-loading,ai-result}.tsx and index.ts
│   │   ├── auth/auth-shell.tsx
│   │   ├── layout/{footer,navbar}.tsx and index.ts
│   │   ├── map/{culture-map,map-renderer}.tsx and index.ts
│   │   └── ui/{button,container,search-suggestions,skeleton,toast-provider}.tsx and index.ts
│   ├── hooks/{index,use-ai-request,use-media-query}.ts
│   ├── lib/
│   │   │   ├── supabase/{client,index,middleware,server}.ts
│   │   ├── constants.ts
│   │   └── utils.ts
│   ├── providers/{auth-provider,index}.tsx
│   ├── services/gemini.service.ts
│   └── types/{database,index}.ts
├── supabase/schema.sql
├── tests/
│   ├── components/{ai-error,ai-loading,ai-result,button,container,skeleton}.test.tsx
│   ├── hooks/use-ai-request.test.ts
│   ├── integration/
│   │   ├── api-{cultural-dna,cultural-etiquette,food-trail,heritage-story,hidden-gems,trip-planner}.test.ts
│   │   ├── auth-flow.test.tsx
│   │   └── supabase-service.test.ts
│   ├── unit/{constants,gemini-service,utils}.test.ts
│   └── setup.tsx
├── .env.example
├── .gitignore
├── .prettierignore
├── .prettierrc
├── CultureLens-Setup.cjs
├── embarko.json
├── Start-CultureLens.cmd
├── WINDOWS-SETUP.md
├── README.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── playwright.config.ts
├── postcss.config.mjs
├── vitest.config.ts
├── tsconfig.json
└── tsconfig.tsbuildinfo  # generated local TypeScript cache
```

Generated folders such as `.next/`, `node_modules/`, `test-results/` and `playwright-report/` are local build/test output and are not part of the application source tree.

## Requirements

- Windows 10/11 for the commands below.
- Node.js 22 or 24 and npm. The supplied [`WINDOWS-SETUP.md`](WINDOWS-SETUP.md) documents those versions.
- Git for cloning the project.
- A Google AI Studio Gemini API key for Gemini-backed features.
- A Supabase project for authentication and account-backed saved data. Hidden Gems itself does not require Supabase.
- Internet access for Gemini, Nominatim, Overpass, OpenStreetMap map tiles and Unsplash images.
- A GPS-capable browser/device and a secure context (HTTPS or local loopback) to test successful geolocation.

## Windows installation

Open PowerShell in the project directory. `npm.cmd` is used to avoid PowerShell execution-policy errors that can block the `npm.ps1` shim.

```powershell
git clone https://github.com/Sanjay10tech/sanjay-shukla-H2S-IND.git
Set-Location sanjay-shukla-H2S-IND
Copy-Item .env.example .env.local
npm.cmd ci
```

Edit `.env.local` in a local editor and replace placeholders with values from your own services. Do not paste credentials into source files or commit `.env.local`.

The existing `Start-CultureLens.cmd` launcher is also present. Its setup helper can update the local Gemini key and start the Trip Planner, but it performs a sample Gemini request (uses quota) and may switch to its configured fix branch if the expected Gemini model string is absent. Review [`CultureLens-Setup.cjs`](CultureLens-Setup.cjs) before using that helper in a checkout with local changes. The direct commands below do not switch branches.

## Environment variables

Copy [`.env.example`](.env.example) to `.env.local`. The example file contains placeholders only.

| Variable | Required for | Exposure |
| --- | --- | --- |
| `GEMINI_API_KEY` | Gemini routes and the Heritage Scanner/Voice Tour server action | Server-only secret; never prefix with `NEXT_PUBLIC_` |
| `GEMINI_MODEL` | Optional model override; defaults in code to `gemini-3.5-flash-lite` | Server-only configuration |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Auth and account data | Public project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser/server Supabase client | Publishable key; use with RLS, never a service key |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional admin-client helper only | Server-only secret; current feature flows do not need it |
| `NEXT_PUBLIC_APP_URL` | Canonical site metadata and sitemap origin | Public URL; defaults to `http://localhost:3000` |

```dotenv
GEMINI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
NEXT_PUBLIC_APP_URL=your_public_app_url
# Optional model override (omit to use the code default):
# GEMINI_MODEL=your_gemini_model
```

The service-role value above is optional for current end-user flows. Never put it in browser code, `NEXT_PUBLIC_*`, screenshots or issue reports.

## Run locally

```powershell
npm.cmd run dev
```

Open `http://localhost:3000`. Stop the server with **Ctrl+C**. GPS is allowed on localhost by browsers as a secure development context, subject to browser permission and device availability.

## Build and test

Commands below are defined by [`package.json`](package.json):

```powershell
npm.cmd run build       # Next.js production build and TypeScript checks
npm.cmd run lint        # ESLint, configured to fail on warnings
npm.cmd test            # Vitest unit/component/integration suite
npm.cmd run test:e2e    # Playwright desktop and mobile browser suite
npm.cmd run test:coverage
```

The Playwright web server is configured for port `3001` so the test app and browser `baseURL` agree. Browser tests require the Playwright Chromium browser to be installed. Install it with `npx.cmd playwright install chromium` if needed.

Verification performed for the current feature work:

- `npm.cmd run build` passed on the final source.
- `npm.cmd run lint` completed successfully.
- `npm.cmd test` passed: 18 test files and 85 tests.
- The full Playwright run reported all 104 Desktop Chrome and Mobile Chrome cases as passed.
- Browser checks covered Hidden Gems manual search, OSM result count, map markers, category filtering, click-only GPS invocation and denied-permission UI.
- Browser checks covered artisan sample filtering, profile modal, form required fields, demo confirmation and a 390px viewport with no horizontal overflow.
- `POST /api/ai/craft-story` returned Gemini content in one live development request.
- No successful physical-device GPS fix, Supabase account/database write or Heritage Scanner image request is claimed.

## Deploy to Vercel

1. Push or import the repository into your own GitHub/Vercel account. This README update does not push or deploy anything.
2. In the Vercel project settings, add the variables from [Environment variables](#environment-variables) to the needed Development, Preview and Production scopes.
3. Apply `supabase/schema.sql` to your Supabase project and configure the Auth redirect URLs for the deployed origin if you plan to use accounts.
4. Use the Next.js framework preset and the standard commands: install `npm ci`, build `npm run build`. No custom output directory is required.
5. Deploy a preview, then verify Gemini generation, Supabase auth/RLS, Nominatim/Overpass availability and GPS permission from a real HTTPS device before announcing those production paths as verified.

Never set `SUPABASE_SERVICE_ROLE_KEY` as a `NEXT_PUBLIC_*` variable. A production Supabase project must enforce RLS as the checked-in schema intends.

## Screenshots and demo

The following actual screenshot files are available in `artifacts/screenshots/`. They show the pre-existing app screens; they do **not** document the newly added Hidden Gems results or artisan page.

| Screenshot | File |
| --- | --- |
| Home, desktop | [`home-desktop.png`](artifacts/screenshots/home-desktop.png) |
| Home, mobile | [`home-mobile.png`](artifacts/screenshots/home-mobile.png) |
| Explore, desktop | [`explore-desktop.png`](artifacts/screenshots/explore-desktop.png) |
| Cultural map, desktop | [`cultural-map-desktop.png`](artifacts/screenshots/cultural-map-desktop.png) |
| Trip planner, desktop | [`trip-planner-desktop.png`](artifacts/screenshots/trip-planner-desktop.png) |
| Login, desktop | [`login-desktop.png`](artifacts/screenshots/login-desktop.png) |

![CultureLens AI landing page on desktop](artifacts/screenshots/home-desktop.png)

Start the app locally and visit `/explore/hidden-gems` or `/explore/local-artisans` for the live demo. No public deployed demo URL was confirmed.

## GPS and external services

- Browser geolocation requires an explicit click on **Discover Near Me**. The visitor can deny it and use destination search.
- For GPS success, use HTTPS or localhost, allow location access, and test on a real device/browser with location enabled. A headless browser permission grant without a real position is not evidence of GPS discovery.
- Nominatim and Overpass are public OpenStreetMap services. They can rate-limit, return incomplete coverage or be temporarily unavailable. Do not treat one successful local request as an uptime guarantee.
- OSM mapping data and tiles require visible OpenStreetMap attribution. Respect the [Nominatim usage policy](https://operations.osmfoundation.org/policies/nominatim/) and [tile usage policy](https://operations.osmfoundation.org/policies/tiles/).
- Gemini calls require `GEMINI_API_KEY`, an accessible model and remaining quota. Gemini output is generated text and should be checked before being used as historical fact.
- Unsplash craft photos are illustrative sample imagery. Existing destination image credits are listed in [`public/images/ATTRIBUTION.md`](public/images/ATTRIBUTION.md).

## Security and privacy

- Gemini API keys and Supabase service-role keys stay on the server. Do not put secret values in Git, client components, build logs or public screenshots.
- Only the visitor-triggered GPS flow reads browser coordinates. Coordinates are sent to the app’s nearby endpoint so it can query Overpass; this feature does not save them to Supabase.
- Manual destination text is sent to the server geocoder. Avoid entering sensitive personal location notes.
- Supabase account tables are expected to use the RLS policies defined in `supabase/schema.sql`. Verify project policies before launch.
- Workshop inquiry values are only checked in the browser. They are not submitted to a server, stored or shared by this demo flow.
- Image uploads for Heritage Scanner are size/type constrained in the server action; the current UI sends the selected image to the configured Gemini service for analysis.

## Known limitations and troubleshooting

| Symptom | Likely cause / next step |
| --- | --- |
| `npm` is blocked by PowerShell | Use `npm.cmd` as shown above, or adjust your local execution policy through your normal IT process. |
| `GEMINI_API_KEY is not configured` | Add a valid key to local `.env.local` or the hosting environment, then restart/redeploy. |
| Gemini returns quota, access or model errors | Check AI Studio project, key, model access and quota. The UI reports provider failures instead of substituting fake AI output. |
| GPS permission is denied or unavailable | Allow browser location or use destination search. HTTPS is required outside localhost. |
| Nearby query returns no places | Try a better mapped location or a larger radius; OSM coverage and tags are community maintained. |
| Nearby API/geocoding returns an upstream error | Retry later; public OSM endpoints have shared capacity and policies. |
| Map canvas is blank | Check browser console, OSM tile connectivity and whether Leaflet finished loading. |
| Supabase sign-in/save does not work | Check URL/key, applied schema, Auth redirect configuration and RLS policies. No live database write was verified here. |
| Profile inquiry says validated | This is the intended demo result; no artisan was contacted and no booking exists. |
| Artisan profile does not match a destination | Only four clearly labeled sample profiles exist; there is no real artisan directory yet. |
| Playwright cannot find its browser | Install the Playwright browser required by the project, then rerun `npm.cmd run test:e2e`. |

## Roadmap

- Verify successful GPS discovery on supported physical devices and broaden robust location/API error telemetry without retaining raw coordinates.
- Improve OSM result descriptions, duplicate grouping, image attribution and operator-friendly filtering.
- Replace illustrative artisan cards with an opt-in, verified artisan directory and consented profile/photo workflow.
- Add a real workshop inquiry backend only after defining a suitable data model, privacy policy, delivery process and artisan confirmation flow.
- Explore consent-based profiles, favorite crafts and saved place collections using the existing Supabase patterns.
- Add source references and editorial review for AI-generated cultural information.
- Add automated tests for the new routes and flows and capture dedicated screenshots after review.

## Hackathon impact and scaling

CultureLens demonstrates how cultural learning, local discovery and practical planning can sit in one mobile-friendly flow. Its MVP has clear seams for scaling: server routes isolate external providers; map data stays separate from generated prose; account storage is behind existing Supabase helpers; and sample artisan content can be replaced by a consented, verified source.

At broader scale, the project would need provider rate-limit/backoff design, monitored API budgets, reviewable historical sources, location privacy controls, verified local partners, moderation, accessibility audits and a real workshop fulfillment workflow. The current project does not claim those operational capabilities.

## Credits and license

- **Developer:** Sanjay Shukla ([GitHub profile](https://github.com/Sanjay10tech)).
- **Photography:** Existing destination photo credits are in [`public/images/ATTRIBUTION.md`](public/images/ATTRIBUTION.md). Artisan photos are illustrative Unsplash images.
- **Map data and tiles:** [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
- **External providers:** Google Gemini and Supabase, configured by the project owner.

No `LICENSE` file is present in the inspected repository, so this README does not claim an open-source license.
