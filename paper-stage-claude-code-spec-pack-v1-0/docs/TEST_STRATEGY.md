# Test Strategy

## Test pyramid

- unit tests for normalization, dedupe, theme safety, AI result shaping
- integration tests for import flows and API contracts
- end-to-end tests for primary user journeys

## Critical E2E paths

1. signup -> verify -> Import Pass -> portal preview
2. manual link import -> organized library
3. create draft -> run AI rewrite -> save -> export
4. upload banner/avatar -> apply theme -> public page renders
5. publish work -> feed item -> comment -> like -> report

## "No fake done" checks

- buttons must be connected to working handlers
- server actions must return explicit states
- loading spinners must terminate
- empty lists must render meaningful empty states
