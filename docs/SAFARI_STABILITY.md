# iPhone Safari stability audit

## User-facing rule
Browsing and Droppy playback must stay lightweight on iPhone; leaving a player must stop its audio and animation work.

## Findings and changes
The reported physical-iPhone crash cannot be conclusively attributed without device diagnostics. Source inspection confirmed three significant risks: 148 simultaneous Library cards, one bookmark hook/cloud read per card, and speech narration with uncancelled scene timeouts plus frame-by-frame React progress updates. Repeated backdrop filters and a fixed page background added compositing overhead.

- Replaced narration entirely with the supplied 250 KB MP3 in `public/droppy_voice.mp3`, started directly from a tap. No speech synthesis, playback timers, or animation-frame loops remain in the player.
- Used all nine supplied caption cue timings; audio `currentTime` is the only playback clock. Normalized the SRT-style uploaded text to valid WebVTT in `public/droppy_voice.vtt`. The browser-safe timeline module contains the same timings for custom SVG scenes/captions, with boundary tests.
- Paused audio on backgrounding, pagehide, or leaving the viewport. Disconnected the observer/listeners and released the media source on unmount. Native pause/resume/mute/replay remain available.
- Memoized the SVG stage and paused all its animations while playback is paused. Disabled secondary mobile animations, preserving the mascot/scene changes. Reduced-motion preferences also disable SVG animations.
- Switched long peptide lists to bounded 12-item pages, discarding previous DOM rather than accumulating all profiles. Search/filter changes reset to page one, including clearing a search. All catalog entries remain reachable.
- Shared one bookmark hook across Library cards, eliminating per-card listeners and account reads without changing persistence or permissions.
- Disabled mobile/coarse-pointer backdrop filters across shared glass utilities and Tailwind blur surfaces, used opaque theme surfaces, reduced shadow area, removed the fixed page background and decorative mobile blur. Desktop glass styling remains.
- All app content images are lazy-loaded and asynchronously decoded. Existing vial images are already compact WebP (largest dimensions 960 × 600); no image content was replaced.

## Places checked
“Read” means the relevant source was inspected. “Run” means browser interaction/DOM checks were performed. No signed-in data modifications were needed or performed for this audit.

| Place | Source finding / status after changes | Verification |
| --- | --- | --- |
| Welcome | Shared recorded player, lazy/async hero, lighter glass/decoration | Read + run at 390px, recorded playback with reduced motion |
| Library / Peptides | Bounded cards, single parent bookmark hook, all search/category/favorites filters retained | Read + run: all 148 unique profile links across 13 pages, search/category/clear-search resets, 12-card DOM bound |
| Category overview and category detail | Overview already paged; details now bounded with lazy/async images | Read + run both |
| Home search | Previously rendered every matching peptide; now bounded pages | Read + run guest entry and search pagination |
| Favorites | Previously rendered all saved cards; now bounded pages | Read + run signed-out prompt; paging helper tested with 148 items |
| All peptide profile pages | Shared template has one compact lazy/async image, no persistent animation loop | Read template + run GHK-Cu profile |
| Infusions / drip menu / comparison | Shared recorded player, existing six-item menu paging, lazy/async thumbnails; modal blur disabled on mobile | Read menu/comparison + run layout and complete recorded playback |
| Pharmacy / What's Inside | Existing ingredient paging; compact thumbnails and hero now async/lazy; shared glass mitigated | Read + run |
| My Tracker / infusion-history component | History rows now bounded; no records altered; form uses lighter shared input surfaces | Read + run guest screen; history source read |
| Member dashboard | Saved summary already limited to five; shared history uses bounded rows | Read |
| Settings / Profile | Shared glass and inputs mitigated; no narration or animation loops | Read + run signed-out screens |
| Log in / sign up / forgot password | Shared inputs and shell mitigated; no speech or recurring animation timers | Read + run sign-in/sign-up layouts |
| Password reset | Existing timeout and auth subscription cleaned on unmount; shared surfaces mitigated | Read + run invalid-link screen |
| Glossary | Existing paging of small text-only list; shared glass mitigated | Read + run |
| Privacy | Static text; shared glass mitigated | Read + run |
| Floating Droppy assistant, navigation, dialogs, sheet/drawer overlays | No speech narration in the assistant; its decorative bob disabled on mobile; all shared backdrop surfaces covered by mobile rule | Read shared components/CSS + run rendered mobile shells |
| Auth, favorites and mobile-size listeners | Shared auth timer is bounded; favorites and media-query subscriptions remove listeners on unmount | Read |
| Background jobs, database functions, permissions and historical records | Not involved in audio or page compositing; unchanged | No server/data changes |

## Verification and limitations
- 14 automated tests passed: existing auth/safety tests, supplied caption/scene boundaries, and bounded pagination reaching all 148 profiles.
- Chromium at 390 × 844: search/pagination, mobile routes, no horizontal overflow, no active backdrop filters, and no runtime errors.
- Desktop checks confirmed Welcome, Library and Infusions retain glass effects and have no horizontal overflow.
- Actual MP3 playback ran to completion (~41.6 seconds) with IV, peptide, provider and final captions. Pause/resume, mute/unmute, replay, background/offscreen pause, route cleanup and reduced-motion playback passed.
- Preview build reports `build OK`.
- Playwright WebKit launches, but the app test cannot run in this sandbox: the media process reports missing GStreamer `appsink`/`autoaudiosink` plugins and crashes. This is not proof of an iOS application failure. Physical iPhone Safari and audible playback still require retesting.
- Nothing published. No auth, billing, permissions, catalog text, or settled user records were changed.