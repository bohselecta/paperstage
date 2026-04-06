# AI Orchestration

## Objective

Provide near-free creative assistance without collapsing under concurrent use.

## Core architecture

Hosted web app + worker + Home Inference Node + local OpenAI-compatible model server.

The Home Inference Node keeps an outbound authenticated connection to the SaaS backend and forwards jobs to a local inference endpoint.

## Job lanes

### Fast lane
Low-latency text transformations:
- line rewrite
- alt chorus
- title suggestions
- short captions
- classification
- style compression

### Heavy lane
Queued, stateful jobs:
- import organization
- series clustering
- portal copy pack
- creator style map
- release kit
- corpus summarization

## Product requirements

- user-visible AI outputs must be editable
- jobs must have progress states
- failures must be retryable
- queue limits must be explicit
- usage must be tracked per user and per job type

## Data discipline

Separate:
- source truth metadata
- user-authored metadata
- AI-generated suggestions

Never overwrite source truth with AI assumptions.

## Caching

Safe cache candidates:
- series clustering results for immutable imports
- stable portal copy suggestions
- style maps
- generated title packs

Avoid caching:
- highly personalized conversational drafts without appropriate keys
- anything that depends on volatile user edits unless versioned

## Corpus-aware generation

The AI should consume structured creator memory:
- imported titles
- imported descriptions
- prior drafts
- user-pinned favorites
- series labels
- creator motifs

It should produce:
- motifs summary
- tonal lanes
- title patterns
- suggested next moves
- style-aware prompts

## Operational safeguards

- per-user concurrency caps
- queue prioritization
- timeout budgets
- cancellation support
- audit logs for heavy jobs
- admin switches to disable expensive pathways

## Model strategy

Use separate model profiles:
- fast text model
- heavier creative summarization model

Keep the system provider-abstracted at the orchestration layer.
