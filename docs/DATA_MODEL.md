# Data Model

## Core principle
The schema must support cross-format creator output and preserve relationships between related assets.

## Main entities

### users
Auth identity.

### profiles
Public user identity.

### portal_themes
Safe visual customization.

### source_connections
Connected accounts and source credentials.

### import_passes
One-time onboarding import records.

### works
Canonical content object.

### work_assets
Images, thumbnails, covers, clips, uploads.

### work_links
External links for a work.

### series
Recurring thematic or narrative grouping.

### collections
Creator-curated shelf.

### release_families
A release-level grouping for cross-format output.
A release family can link a song, cover image, teaser clip, portal card, and caption pack.

### release_family_items
Join table connecting works/assets to a release family with roles.

### drafts
Writing Lab objects.

### prompt_packs
Reusable creator prompt structures.

### release_kits
Final-mile packaging outputs.

### corpus_memory
Creator-specific derived memory.

### rights_records
Provenance + publication memory.

### posts / comments / likes / follows
Lightweight social graph.

### notifications
User alerts.

### moderation_events
Report and action history.

### ai_jobs / ai_usage_events
Async AI pipeline and usage control.

## Important design choices
- works are the central object
- release families prevent cross-format release data from becoming a mess
- rights_records are separate so they can evolve without bloating works
- corpus_memory must be inspectable and editable by the user later
