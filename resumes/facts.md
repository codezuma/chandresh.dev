# Resume facts ledger

This ledger lists every claim a resume may make, with where it was checked. The `role-resume` skill writes only from here. Add a fact only with its source. When the source is Chandresh, write "source: Chandresh" and the date.

Last full check: 2026-11-30 (Wrinsy, Odem and client sites re-read from git; earlier entries from 2026-10-29).

## Contact

| Fact | Source |
| --- | --- |
| github.com/codezuma and linkedin.com/in/chandresh-22 resolve (HTTP 200) | curl, 2026-10-29 |
| Email patidarchandresh21@gmail.com, phone +91 9784205657 | source: Chandresh, email confirmed as his inbox 2026-11-30; phone not tested |

## Kraftbase, Software Engineer (Sept 2024 – Present)

### Wrinsy: laundry pickup and delivery for apartment communities

| Fact | Source |
| --- | --- |
| 2 React Native (Expo) apps, `wrinsy-resident` and `wrinsy-internal` (drivers and staff), in one pnpm monorepo with `shared-ui`, `shared-api` and `shared-types` packages | wrinsy-mobile `apps/`, `packages/` |
| Next.js admin / ops console, with a sorter scan route | wrinsy-admin |
| Releases versioned with Changesets; EAS builds in GitHub Actions | wrinsy-mobile `.changeset/`, `.github/workflows/eas-build-dev.yml` |
| Custom Expo native module bridging Ojmar's OCS Smart BLE lock SDKs (Android `.aar`, iOS `.xcframework`) into React Native, with Kotlin and Swift bridge code, for smart lockers | wrinsy-mobile `packages/expo-ocs-lock` (podspec: "OCS Smart (Ojmar) BLE lock SDK bridge for Expo") |
| Locker secrets encrypted with AES-256-GCM | wrinsy-server `src/utils/locker-secrets.ts` |
| Care-tag scanner in 4 stages: Claude Vision extraction via forced-JSON tool use, deterministic rules engine, confidence gate, output | wrinsy-server `src/utils/care-tag-classifier.ts` |
| Claude also used for fraud checks and quote sentiment | wrinsy-server `src/utils/fraud-check.ts`, `quote-sentiment.ts` |
| Salesforce CRM sync and Agentforce in-app AI chat | wrinsy-server `salesforce-client.ts`, `agentforce-client.ts` |
| Removed up to 60 s of queueing delay from every Agentforce chat reply: cron dispatch replaced by a synchronous call, with sends serialized per session and transient failures retried once | wrinsy-server commit 6639694 (PR #49), by Chandresh |
| E-paper shelf labels (Minew ESL) and OSRM route optimization for drivers | wrinsy-server `minew-esl-client.ts`, `services/routing.service.ts` |
| Notification sync through a RabbitMQ outbox worker (Novu) | wrinsy-server `scripts/novu-sync-worker.ts` |
| Authorship: all mobile commits; most admin commits; about 80% of server commits (one other developer) | `git log` author counts |

#### Wrinsy, added 2026-11-30 (all commits by Chandresh unless noted)

| Fact | Source |
| --- | --- |
| Resident Support integration with Salesforce Service Cloud: resident case, reply, choice and rating endpoints proxied to Salesforce; signed, revocable photo links; inbound `/salesforce/case-updates` and `/salesforce/tasks` with eventId idempotency; outbox retried at 1, 5, 30, 120 min then daily for 3 days | wrinsy-server "Add Resident Support integration with Salesforce" (2026-11-17) |
| Notification outbox claim moved from a Prisma interactive transaction (failing every minute with P2028) to one `UPDATE ... FOR UPDATE SKIP LOCKED ... RETURNING` | wrinsy-server "Claim Novu outbox rows without an interactive transaction" (2026-11-19) |
| CI applies Prisma migrations to staging before the Portainer webhook redeploy; deploy checks wait for a source hash baked into the Docker image | wrinsy-server commits of 2026-11-18 and 2026-11-19 |
| k6 load test of the resident API: 100% OK at ~100/s (p95 580 ms) and ~200/s (p95 643 ms); 74% OK at ~260/s; failures spread over every route. Staging, 2026-11-24, one client machine | wrinsy-server `load-tests/README.md` |
| API rate limit configurable by environment variable | wrinsy-server commit, 2026-11-24 |
| ESL tags modelled as assignment episodes across units and locks; unit onboarding endpoints; support alerts sent through AWS SES | wrinsy-server commits, 2026-11-12 and 2026-11-16 |
| Resident app support flow (Cares Team): chat, photo uploads, choices, call booking, ratings, Track my bag; push opens the request from a cold start; push token registered on every launch; in-app feed reads self-hosted Novu | wrinsy-mobile commits, 2026-11-17 to 2026-11-25 |
| Driver app property home, route progress and in-app navigation with a Jest suite | wrinsy-mobile commit, 2026-11-19 |
| Both apps upgraded to Expo SDK 57 / React Native 0.86; iOS builds on Xcode 27 for ITMS-90725; staging Android APK variant and staging App Store Connect app | wrinsy-mobile commits, 2026-11-24 to 2026-11-26 |
| KoamTac barcode sleds connected over BLE with auto-reconnect when USB-C sleds don't appear as external accessories | wrinsy-mobile commit, 2026-11-13 |
| Care-tag scans return "No tag found" for unreadable labels | wrinsy-server and wrinsy-mobile, 2026-11-26 |
| Authorship since 2026-06: wrinsy-server 146 of 151 non-merge commits; wrinsy-mobile 205 of 206 | `git shortlog` |

### Odem: wellness app for meditation, breathwork and yoga

| Fact | Source |
| --- | --- |
| Expo app: onboarding, programs, offline downloads, live sessions, 7 languages with RTL Arabic, PostHog analytics | odem-mobile `src/features`, `src/i18n/languages.ts` |
| Agora live classes | odem-mobile `react-native-agora`; server `services/agora` |
| AI coach on GPT-4o-mini with 5 catalog tools, at most 3 tool rounds, regex intent router, SSE streaming | odem server `services/ai/agent.service.ts`, `tools.ts`, `intent-router.ts` |
| Whisper voice input; prompt-injection guard | `services/ai/transcribe.ts`; commit a0a55f8 |
| RAG: text-embedding-3-small, pgvector `vector(1536)` with HNSW cosine indexes, plain-query fallback when embeddings are missing | init migration; `vector-search.ts`; `live-search-fallback.test.ts` |
| Every recommended ID re-verified in the database before it reaches the user | `AI-CHAT-EVALUATION.md` |
| Memory: preferences and dislikes kept, conversations summarized past 10 messages | `feedback-memory.ts`, `summarizer.ts` (`SUMMARIZE_THRESHOLD = 10`) |
| 28 deterministic AI tests, plus live and deep OpenAI scorecards | `src/__tests__/ai/*.test.ts`; `scripts/evaluate-ai-*` |
| Encrypted HLS: S3 → MediaConvert → CloudFront signed URLs; Redis playback grants | `services/aws/*`; `services/redis/playback-grant.ts` |
| Bun/Hono/Prisma API with 17 feature modules and 90+ test files; CI checks migrations on a disposable Postgres | `src/features`; `.github/workflows/deploy.yml` |

**Checked 2026-11-30:** `agent.service.ts` now excludes programs in disliked categories and dismissed program, session and practitioner IDs. Disliked program names still reach the model only through the prompt, so bullets say "disliked categories and dismissed items are excluded", not "every dislike".

#### Odem, added 2026-11-30

| Fact | Source |
| --- | --- |
| Admin: staff 2FA enforced through Clerk (`STAFF_MFA_REQUIRED`), off by default | odem "feat(admin): require a second factor for staff (A1)", by Chandresh |
| Admin audit log written by `requireRole` after every successful admin-only mutation, secrets redacted, 8 KB cap | odem "feat(admin): security log of every admin change (A28)", by Chandresh |
| Admin analytics: weekly members, practice, plan conversion, 7/30-day retention by signup week, mood check-ins, built from first-party data | odem "feat(admin): Analytics page ... (A25, A26)", by Chandresh |
| Community reports moderation (dismiss, hide post, suspend) and ban/unban | odem A18, A10, by Chandresh |
| Odem repo authorship since 2026-06: about 150 of about 250 non-merge commits (other main contributor: one developer) | `git shortlog` |
| Test files in the odem repo: 103 | `git ls-tree` count, 2026-11-30 |

### PractaLuma: AI-first EHR for mental health practices

| Fact | Source |
| --- | --- |
| Product: "The AI-first EHR for mental health": calendar and scheduling, AI Scribe that drafts notes with "the full transcript alongside for review", multi-speaker AI transcription, letters, role-based permissions ("The right access for each role"), and a patient portal for "invited clients" | practaluma.com, /features, /pricing, /security, 2026-11-30 |
| Web app at app.practaluma.com; marketing site runs on Next.js | practaluma.com page assets, 2026-11-30 |
| PractaLuma is a Kraftbase client; Kraftbase is the service company. Chandresh worked on it as Kraftbase staff, so don't call him its "founding engineer": say he built the web app from scratch as its first engineer | source: Chandresh, 2026-12-09 |
| Built the whole web app frontend (web only, no mobile app) | source: Chandresh, 2026-11-30 and 2026-12-09. The web app repo is not reachable from the chandresh-kraft or codezuma GitHub accounts, so authorship is not checked in git |
| Also worked on the FastAPI backend (`kraftbase/practaluma-backend`), so PractaLuma counts as full stack work | source: Chandresh, 2026-12-09. Not verified in git: the repo is not cloned locally and `gh` returns 404 for it. What he built in it is not yet recorded |
| Backend feature: custom forms. Clinicians build reusable forms and collect responses; forms are versioned, so when a form is edited, earlier responses stay tied to the version they answered. He also handled the database migrations for it | source: Chandresh, 2026-12-09. Not verified in git. "reusable" is from his dictated "readable" |
| Frontend feature: the calendar was his major frontend piece | source: Chandresh, 2026-12-09 |
| Built a design system for the app | source: Chandresh, 2026-11-30 |
| Built an interactive calendar: click to move appointments, an event manager, drag and drop | source: Chandresh, 2026-11-30 |
| Added live transcription | source: Chandresh, 2026-11-30 |
| Built multi-role login | source: Chandresh, 2026-11-30. Role names are not recorded |
| Chrome extension (`kraftbase/practaluma-extension`, React 19, Vite, Clerk) was written by other Kraftbase developers; no commits by Chandresh. Don't claim it | `git log --all`, 2026-11-30 |
| Superseded: the 2026-11-30 check also found no Chandresh commits in `practaluma-backend`; Chandresh says he worked on it (2026-12-09), so his commits may be under another git identity or were rewritten | note, 2026-12-09 |
| Web app stack: Next.js App Router, Tailwind, Radix UI, Clerk, Zod, TipTap, Zustand, PostHog, Sentry. Roles in the app: admin, practitioner, client | app.practaluma.com JS and CSS bundles (login shell only), 2026-11-30 |
| Still needed: the forms feature's scale (forms, responses, versions), the calendar and transcription libraries (not in the login bundles), user numbers, and the dates worked; the stack above is the live app today, the frontend authorship is source: Chandresh | ask Chandresh |
| Old note, superseded: the web app's framework and libraries (for example Next.js, the calendar library, the transcription provider), and the dates worked | ask Chandresh |

## Client websites (Kraftbase)

| Fact | Source |
| --- | --- |
| Next.js marketing sites built from Figma: Wrinsy (Sanity CMS, Clerk), Odem (GSAP, Spline scenes, audio-driven visualizer), PrimaSolv (Sanity, AWS SES contact form), Simora, Clandestine (Motion), Fractal Labs (GSAP, Lottie) | the six repos under kraftbase/; Chandresh is the main or only human author in each |
| PrimaSolv: 8.8 s mobile LCP traced to hero images preloaded without `fetchPriority=high`; AVIF enabled (hero 16.1 KB WebP to 10.1 KB AVIF); gtag.js (~170 KB) moved to `lazyOnload`; Lenis skipped on touch devices. The LCP after the fix is not recorded | primasol commits of 2026-09-26 |
| Wrinsy site: fixed an A2P 10DLC SMS consent disclosure (error 30908) | wrinsy-landing-page PR #57 |

### Earlier Kraftbase work

| Fact | Source |
| --- | --- |
| Real-time trading game: Binance WebSockets with custom order matching; BullMQ + Redis trade alerts | Chandresh's previous resume |
| Design system with Tailwind and Radix UI | Chandresh's previous resume |

## Ritzyware, Software Engineer (Apr – Aug 2024)

| Fact | Source |
| --- | --- |
| 40% faster load times on client React/Next.js apps through rendering work | Chandresh's previous resume. How it was done is not recorded yet |
| E-invoicing on government compliance APIs with validation before filing | Chandresh's previous resume. Whether it was GST IRN/QR is not confirmed |
| Flutter app with Firebase Cloud Messaging push | Chandresh's previous resume |

## CrunchyMedia, Frontend Engineer (Oct 2023 – Jan 2024)

| Fact | Source |
| --- | --- |
| The product is Chati (chati.ai), a WhatsApp Business API platform for Indian businesses | crunchymedia.in, 2026-10-29. Chandresh to confirm he worked on Chati |
| Built its CRM, with WebSocket delivery across concurrent chats | Chandresh's previous resume |
| Built a front-end engine for custom WhatsApp Flows | Chandresh's previous resume |

## Kraftbase, Software Engineer Intern (Jul – Sept 2023)

| Fact | Source |
| --- | --- |
| Hospitality platform: property map with location filters, Supabase Postgres functions and RLS, API caching | Chandresh's previous resume. Map library and geo-query method not recorded |

## Open source and projects

| Fact | Source |
| --- | --- |
| Slashbase (1.3k stars): PR #122, table refresh, merged 2023-05-04 | github.com/slashbase/slashbaseide/pull/122 |
| FormsLab (546 stars): PR #145, global progress bar, merged 2023-04-17 | github.com/Ryczko/FormsLab/pull/145 |
| RSVP for TeamShiksha: Figma UI and the matching frontend design system | Chandresh's previous resume |

## Still needed from Chandresh

- PrimaSolv: the mobile LCP and PageSpeed score after the September fixes, so the bullet can state a result.
- Wrinsy: is the resident app live in the App Store and Play Store, and how many properties or residents use it?

- Business numbers for Wrinsy and Odem: residents or users, pickups per week, App Store rating, crash-free rate, retention.
- Ritzyware: how the 40% was achieved, and whether the e-invoicing was GST IRN/QR.
- CrunchyMedia: whether the Flows builder was drag-and-drop or exported Flow JSON; the CRM's scale.
- Intern: the map library, and whether geo search ran in Postgres/PostGIS.
