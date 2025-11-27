# Time Bandit Studio Rollout Plan

## Architecture Decisions
- **Firebase-first**: Keep Auth, Firestore, and Storage for the MVP to align with Google Maps/Play Services. Continue using Cloud Functions for publish/validation and optional Vision API calls.
- **Creator experience as PWA**: Ship a responsive web app installable on desktop/mobile. Native creator apps are unnecessary right now; we can wrap the PWA in Capacitor later if store distribution is needed.
- **Vision API**: Start with an accept-all "dummy" verifier for photo challenges to unblock UX. When ready, swap in Cloud Vision SafeSearch/label detection behind a toggle and rate-limit via a Cloud Function.
- **Puzzle embeds**: Use web components/JS plugins for jigsaw and word-search to reduce build time; isolate them in an iframe or shadow DOM wrapper to avoid CSS conflicts.
- **Single-owner accounts (future multi-user)**: MVP keeps single author. Future: an "Account Admin" can invite members, gate per-game permissions (view/edit/create), and retain exclusive publish rights.
- **Offline-friendly runs**: Allow creators to flag games/offers as "offline-capable"; for those, cache assets/puzzles via service worker. Show ads only when online; if offline-only, treat as paid SKUs.

## Near-Term Build Targets (Creator PWA)
1. **Responsive polish + PWA shell**
   - Audit current layout for mobile breakpoints; ensure tap targets ≥44px and fonts scale.
   - Add manifest/service worker for installability and offline caching of editor shell.
2. **Puzzle builder primitives**
   - Trivia: question + answers with correct flag.
   - Photo check: upload UI + dummy accept-all validation; store Storage URL and verification metadata.
   - Jigsaw/word-search: embed chosen plugins via React wrapper with height controls.
   - Media uploads: Firebase Storage with progress + error toasts.
3. **Data model**
   - Firestore path: `artifacts/{appId}/users/{uid}/games/{gameId}/puzzles/{puzzleId}`.
   - Fields: `type`, `title`, `order`, `data` (type-specific), `status`, `updatedAt`.
   - Add `published` collection for immutable snapshots when the admin publishes.
4. **Editing UX**
   - Puzzle list with reorder (drag/drop) and inline status (saved/saving/error).
   - Autosave per puzzle and game metadata with optimistic UI.
   - Empty states and error boundaries for uploads/saves.
5. **Publish + quality checks**
   - "Publish" button performs validation (required fields, at least one puzzle, optional cover image) then copies to `published` collection with `version` and `status`.
   - Dashboard badges for draft vs. published.

## Player App Outline (Expo RN)
- **Content fetch**: Pull latest `published` version of games; support guest play and auth.
- **Puzzle runners**: Render trivia, dummy photo check, embedded jigsaw/word-search, and media playback.
- **Progress & results**: Store per-user progress in Firestore; cache assets when offline mode is enabled for a game.
- **Ads vs. paid**: Show ads only for online sessions; mark offline-only games as paid and skip ads.

## Open Questions / Owner Actions
- Confirm the target jigsaw and word-search plugins (license + mobile responsiveness).
- Decide revenue split rules for future multi-user accounts (admin vs. collaborators) before building permissions.
- Provide the 11 custom icons so we can replace placeholders in the puzzle picker and dashboard.