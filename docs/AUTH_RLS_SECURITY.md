# Auth, RLS, and Security

## Auth choices

- email / magic link or social for general signup
- phone verification for Import Pass unlock
- optional stronger trust flags later for creator-facing privileges

## Why phone verification is scoped

Phone verification should not make the whole product feel heavy.
It should gate expensive actions:
- Import Pass
- future high-cost AI packs
- abuse-prone privileges if needed

## RLS principles

- users can read and modify their own private drafts, assets, and settings
- portal data has public and private partitions
- posts and comments are public-readable when published
- admin/moderation tables are restricted
- source tokens are never client-readable

## Security notes

- all integration tokens encrypted at rest
- service-role work stays server-only
- signed URLs for protected media
- audit log for privileged actions
- rate limiting on comment/post/import/AI endpoints
- anti-abuse hooks for repeated phone / IP / device patterns

## Threats to design against

- mass creation of fake accounts to farm Import Pass
- scraping / replay of private assets
- prompt injection through imported text fields
- malicious or oversized media payloads
- spam / harassment through comments
- privilege escalation through weak server checks

## Operational advice

- make admin overrides explicit
- keep moderation tooling separate from user tooling
- prefer explicit allowlists over vague trust heuristics
