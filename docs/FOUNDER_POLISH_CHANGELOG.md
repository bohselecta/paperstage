# Founder Polish Changelog

## Priority 1: Demo Magic

### What changed
- Created `apps/web/src/lib/demo/seed.ts` — full typed demo data for **@arivale** (Ari Vale)
  - 10 public works (songs, video, cover art, clip) with honest descriptions
  - 2 series ("Weather Reports", "Quiet Hours") with work mappings
  - 1 collection ("Start Here") with curated picks
  - 2 release families ("Forecast", "Paper Lanterns") with summaries
  - 2 rights records with source attribution
  - Film Grain Warm theme with `#C48A5A` accent
- Rewrote `apps/web/src/app/[handle]/page.tsx` — full portal page rendering seed data
  - `resolveTheme()` supports all 6 theme presets with light/dark detection
  - Sections: banner gradient, avatar initial, bio, stats bar, featured works, series shelves, collections, release families, all works grid
  - `WorkPortalCard` component with type icons, descriptions, source attribution
  - 404 page for unknown handles
- Landing page "See a page" button links to `/arivale` — demo works end to end

### Why it matters
A founder or investor clicking "See a page" now sees a real, populated portal with personality — not an empty shell.

---

## Priority 2: Import Pass Polish

### What changed
- Rewrote `ImportPassFlow.tsx` with:
  - URL validation (must be valid URL)
  - Duplicate link detection
  - YouTube link auto-detection with YouTube icon
  - Source count summary (X from YouTube, Y from links)
  - Progress bar during import step
  - Sparkles icon for grouping/organizing step
  - Post-import summary showing breakdown by source type
  - Completion CTAs: "View your library" + "Set up your portal" (not just library)
  - Disabled import button when no sources added
  - Better step indicator with numbered circles and checkmarks
  - Remove button on each source with proper hover state

### Why it matters
The Import Pass is the acquisition hook. First interaction must feel polished and purposeful.

---

## Priority 3 + 5: AI Path & Release Desk

### What changed
- Rewrote `ReleaseDeskEditor.tsx` with:
  - **Context inputs section**: title (required), genre/style, concept/vibe
  - Generate button disabled until title is entered
  - Generated content is specific to the release (uses title, genre, concept in output)
  - Portal blurb, short caption, long caption, teaser, title variants, release notes — all contextual
  - Each field has a description explaining where it's used
  - Long caption includes Suno attribution language
  - Release notes include tools, credits, and rights reminder
  - Provenance caution expanded with AI tool guidance
  - "Regenerate kit" label after first generation

### Why it matters
The Release Desk is Paper Stage's unique product moment — where a creator goes from raw material to publishable release kit. Generic placeholder text destroys credibility.

---

## Priority 4: Portal Polish

### What changed
- Tightened spacing throughout the portal page (section gaps, card padding, typography)
- Better mobile responsive behavior:
  - Avatar and header stack properly on small screens
  - Cards use 2-column grid on sm+ (not 3-column which crowds on tablet)
  - Series descriptions hidden on mobile, shown on sm+
  - Smaller avatar on mobile (24→28 on sm)
- Added `SectionHeader` component for consistent section labeling
- Better card padding responsive (smaller on mobile, standard on sm+)
- Reduced max-width from 3xl to 2xl for tighter reading rhythm

### Why it matters
The portal is the emotional payoff. Every pixel matters when a creator shares this link.

---

## Priority 6: Landing Page Audit

### What changed
- **Fixed critical bug**: All auth links (`/auth/sign-in`, `/auth/sign-up`) were broken because `(auth)` is a Next.js route group (not a URL segment). Fixed across:
  - `PaperStageLandingPage.tsx` (3 links)
  - `SignInForm.tsx` (cross-link to sign up)
  - `SignUpForm.tsx` (cross-link to sign in)
  - `callback/route.ts` (error redirect)
  - `middleware.ts` (public routes list)
  - `packages/config/src/index.ts` (route map)
  - `(auth)/actions/auth.ts` (email callback URL)
- Added smarter public route detection in middleware (any non-app-prefix path treated as portal route)
- Verified all locked copy matches spec exactly

### Why it matters
Every button on the landing page was routing to 404. This was invisible during build but would have been the first thing a real user hit.

---

## Priority 7: Beta Hardening

### What changed
- Added `RESERVED_HANDLES` set to portal page — prevents handle collision with app routes
- Added Sign Out button to app nav (LogOut icon, visible text on sm+)
- Created `SignOutButton.tsx` client component wired to auth server action
- App nav now uses Next.js Link for proper client-side navigation
- Added Settings link to app nav
- Mobile-friendly nav spacing

### Why it matters
Auth edge cases and basic navigation are the difference between "demo" and "product."

---

## Verification

- `pnpm --filter @playhouse/web build` — 24 routes compiled, 0 errors
- `python3 scripts/verify_build.py --spec-only` — passed
- All locked copy verified against copy_lock.csv
- All auth routes resolve correctly
- Demo portal renders full seeded data
- No dead buttons, no fake counts, no placeholder text in production paths
