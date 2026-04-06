# Onboarding and Import Pass

## Goal

Make account creation feel immediately worth it.

## Principle

Do not begin with social setup.
Begin with value:
**Import my world.**

## Flow

1. User signs up with low friction.
2. User lands on Import My World.
3. User sees that the one-time Import Pass requires phone verification.
4. User verifies once.
5. User connects sources and/or pastes links.
6. Import Pass runs.
7. User receives:
   - organized library
   - proposed series
   - featured works
   - suggested bio
   - suggested taglines
   - suggested portal theme
   - auto-built Start Here shelf
   - creator style map
   - idea seeds derived from corpus

## Why phone verification exists

- unlocks an expensive one-time AI action
- discourages throwaway abuse
- creates a stronger trust boundary for rate limits

Do not use phone verification to make the entire product feel heavy.
Use it as a gate for expensive value.

## Import sources

### Must-have
- YouTube
- manual link import

### Stage-aware
- TikTok
- Instagram

## Import Pass outputs

### Structural outputs
- works
- links
- thumbnails
- captions / descriptions
- proposed series
- proposed collections
- featured picks

### Presentation outputs
- banner recommendation
- profile copy draft
- accent palette suggestion
- portal section ordering suggestion

### Creative outputs
- style map
- recurring motifs
- idea seeds
- title pattern observations
- recommended "next draft" prompts

## Guardrails

- one import pass per verified account
- source refreshes later are smaller and more throttled
- imported AI suggestions are editable
- imported groupings are suggestions, not immutable truth
- every imported item preserves source URL and source type

## UX details

The import screen should show:
- simple source choices
- a text box for bulk links
- plain-language explanation of what will happen
- privacy note
- an estimate that results may appear progressively

The result screen should show:
- number of imported works
- proposed series
- portal preview
- copy suggestions
- next recommended action

## Anti-abuse

- per-account cooldown
- per-phone limit
- audit log
- manual admin review hooks
- queue-level rate limiting
