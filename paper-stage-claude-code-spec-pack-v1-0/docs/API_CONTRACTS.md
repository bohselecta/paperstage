# API Contracts

This pack assumes a typed API boundary.

## Main route groups

### Auth
- sign in
- sign up
- verify phone
- sign out

### Import
- create import pass
- start import run
- poll import status
- retry failed source
- finalize imported grouping

### Library
- list works
- get work
- update work
- archive work
- move work
- search works

### Series / Collections / Release Families
- create
- update
- reorder
- attach items
- detach items
- publish / unpublish

### Workspace
- create draft
- update draft
- duplicate draft
- compare draft versions
- run AI transform
- export release handoff

### Release Desk
- generate release kit
- update release kit
- publish portal card
- create feed post from release

### Portal
- get public portal
- update portal settings
- update theme
- reorder shelves
- feature / unfeature items

### Feed
- list feed
- create post
- comment
- like
- follow
- repost/share

### Provenance
- get rights record
- update rights record
- attach provenance note
- flag publication caution

### Moderation
- report target
- mute user
- block user
- admin review queue

## Contract rule
Every API surface must return enough state to support honest UI messaging.
