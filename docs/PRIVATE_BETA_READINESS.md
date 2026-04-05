# Private Beta Readiness

## What works today

### Full user flow
1. **Landing page** → locked copy, responsive, "See a page" links to live demo
2. **Sign up / Sign in** → Supabase auth with email/password, error states, cross-links
3. **Import Pass** → phone verification (honest degradation), URL input with validation, YouTube detection, progress states, completion summary
4. **Library** → 4 tabs (Works, Series, Collections, Releases), search, type filter, sort, source attribution on cards
5. **Portal editor** → 6 theme presets, accent color picker, profile inputs, live preview
6. **Public portal** → seeded demo at /arivale, full sections, Film Grain Warm theme, responsive
7. **Writing Lab** → 3 modes (Idea/Rewrite/Release), mode-specific AI actions, editable AI output
8. **Release Desk** → context-aware kit generation, 6 editable output fields with copy buttons, provenance caution
9. **Feed** → compose, post, like, comment, follow, report
10. **Settings** → account, connections (YouTube available / TikTok+Instagram staged), moderation
11. **Admin** → moderation queue with empty state

### Brand & design
- Warm paper background (#f4ecdd) throughout
- Stage Petal mark in wordmark and hero illustration
- 6 curated portal theme presets
- Consistent typography rhythm
- Mobile responsive across all surfaces

### Honest degradation
- Phone verification skippable when Twilio not configured
- YouTube connector shows "Connect" but other platforms show "Coming soon"
- AI actions simulate with clear [edit this] markers
- Manual link import works without any platform connectors

## What needs production credentials

| Capability | Dependency | Current state |
|---|---|---|
| Phone verification | Twilio Verify | Honest bypass |
| User authentication | Supabase env vars | Server actions in place |
| Database persistence | Supabase Postgres | Schema migrated, no live connection |
| AI generation | OpenAI/Anthropic API | Simulated with shaped output |
| YouTube import | YouTube Data API v3 | Adapter shell |
| File uploads | Supabase Storage | Upload zones present |
| Real-time feed | Supabase Realtime | Not yet wired |

## What is explicitly not built (by design)

- TikTok connector (API not available for this use case)
- Instagram connector (API requires app review)
- Analytics dashboards (no fake charts)
- Payment / subscription
- Email notifications
- Real-time collaboration

## Risk areas for beta

1. **Supabase connection** — all data is client-side/seed until env vars are set
2. **AI quality** — simulated outputs are shaped but need real prompts for quality
3. **Image uploads** — avatar/banner zones are present but upload logic needs Storage config
4. **Rate limiting** — no rate limiting on auth or API routes yet
5. **SEO** — portal pages need proper meta tags for sharing

## Route inventory (24 routes)

| Route | Type | Status |
|---|---|---|
| `/` | Static | Landing page — locked copy |
| `/sign-in` | Static | Auth form |
| `/sign-up` | Static | Auth form |
| `/callback` | Dynamic | OAuth callback |
| `/onboarding/import` | Static | Import Pass flow |
| `/workspace` | Static | Draft hub |
| `/workspace/drafts/[id]` | Dynamic | Draft editor (3 modes) |
| `/library` | Static | Library tabs |
| `/library/series/[id]` | Dynamic | Series detail |
| `/library/collections/[id]` | Dynamic | Collection detail |
| `/library/releases/[id]` | Dynamic | Release family detail |
| `/portal/edit` | Static | Portal editor |
| `/release-desk/[id]` | Dynamic | Release kit editor |
| `/feed` | Static | Social feed |
| `/post/[id]` | Dynamic | Post detail |
| `/settings/account` | Static | Account settings |
| `/settings/connections` | Static | Platform connections |
| `/settings/moderation` | Static | Safety settings |
| `/admin/moderation` | Static | Admin queue |
| `/[handle]` | Dynamic | Public portal |
| `/[handle]/series/[slug]` | Dynamic | Public series |
| `/api/verify/send` | API | Twilio send |
| `/api/verify/check` | API | Twilio check |

## Verdict

**Ready for private beta with demo data.** A founder can walk through the full flow, see a populated portal, and understand the product shape. Production deployment requires Supabase credentials and API keys.
