# Architecture

## Stack
- Next.js App Router for web
- Supabase Auth / Postgres / Storage / Realtime
- worker app for imports, AI jobs, notifications, enrichment
- Home Node for local inference connection
- shared packages for UI, types, AI, integrations, config

## High-level flow

### Import flow
source connector -> import job -> normalize -> dedupe -> group -> create library objects -> create portal suggestions -> persist provenance shells

### Writing flow
workspace draft -> AI transform job -> save version -> optionally create release kit -> export or publish

### Portal flow
published works + series + collections + release families -> public portal rendering

## AI lanes

### Fast lane
- title generation
- rewrite
- short caption generation
- classification

### Queued lane
- import grouping
- corpus summarization
- release kit generation
- style map creation
- provenance enrichment suggestions

## Architecture constraints
- no microservice zoo
- no fake real-time features
- no provider lock baked into app logic
- connector failures must be recoverable
