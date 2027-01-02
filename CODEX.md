# Codex Notes

- 2027-01-02: Version 260: Show the local canvas without waiting for the loader, fetch templates in the background, and load commands and audio dependencies on demand. Cache custom fonts opportunistically without requesting storage permission; keep shared-space boot logic unchanged.

- 2026-12-28: Version 258: Added Ctrl/Cmd+Alt+C/V shortcuts for copying and pasting node size, using physical keys and the existing node-size clipboard while preserving text editing.

- 2026-12-27: Version 257: Restored equal-spacing guides for multiline text of similar font size and kept the editing caret visible through camera panning instead of native viewport scrolling, preserving zoom and selection alignment.

- 2026-12-23: Version 256: Made fly-to-selection use the physical F key regardless of keyboard language, with existing shortcut guards unchanged.

- 2026-12-23: Version 255: Added F to fly to selected canvas items using the existing camera animation, while preserving text editing and musical keyboard controls.

- 2026-12-22: Version 254: Kept link-widget URL and label paste native and plain text by isolating the editor from the canvas rich-text paste handler.

- 2026-10-23: Version 253: Made recorder loops use a longer true overlap where the incoming iteration starts before the outgoing one ends and continues as the active player, and lengthened the subtle transport fades.

- 2026-10-23: Version 252: Added subtle recorder start/pause/stop fades and a short automatic overlap around loop boundaries, preventing encoded audio seams without changing playback controls or routing.

- 2026-10-23: Version 251: Added server-issued Cloudflare TURN credentials and automatic refresh to `/walkie`, with UDP, TCP, and TLS relay paths for cross-device voice across restrictive, public, and mobile networks.

- 2026-10-23: Version 250: Made `/walkie` queue ICE candidates that arrive before the matching remote SDP, so signaling message reordering no longer prevents voice transmission.

- 2026-10-23: Version 249: Fixed `/walkie` voice delivery by pre-negotiating persistent simplex WebRTC channels and inserting the microphone track only while Talk is held, removing the polling-and-teardown race while retaining receiver-only squelch.

- 2026-10-23: Version 248: Added lazy-loaded `/walkie` simplex voice widgets with hold-to-talk button and Right Shift control, shared-space WebRTC audio, receiver-only end-transmission squelch, and no runtime dependencies.

- 2026-10-20: Version 247: Removed the first-zoom connection jump by refreshing lazy widget bounds immediately, slightly increased connection clearance, and darkened the active recorder Loop button while keeping its text black.

- 2026-10-20: Version 246: Froze line and arrow geometry to the preferred 138% canvas appearance, and made recorder Loop toggles preserve the waveform while keeping active text readable.

- 2026-10-20: Version 245: Locked `/vol` to a stable horizontal size and matched its slider handles to `/eq` across canvas zoom levels.

- 2026-10-18: Version 244: Gave `/vol` a perceptual −60–0 dB volume taper with a true mute endpoint while preserving the exact output gain of existing saved widgets.

- 2026-10-18: Version 243: Shortened `/vol`'s visible volume label to “Vol” and made its native slider tracks and handles scale proportionally with canvas zoom like `/eq`.

- 2026-10-18: Version 242: Made `/eq` cuts transition smoothly into isolated per-band notches, so fully muting one band no longer suppresses nearly the entire signal.

- 2026-10-18: Version 241: Added a lazy `/vol` widget with live volume and stereo-pan control for arrow-connected audio, and made the bottom position of each `/eq` band an effective mute point.

- 2026-10-17: Version 240: Made `/eq` slider tracks and handles inherit the widget font and use explicit em-sized native-control parts, keeping their proportions intact at the smallest canvas zooms.

- 2026-10-17: Version 239: Made `/eq` sliders fill their vertical tracks proportionally at every canvas zoom, restored readable standard-black toggle text, and made new equalizers start bypassed with a "Turn on" action.

- 2026-10-17: Version 238: Added a lazy `/eq` 10-band equalizer that applies live, bypassable filtering to arrow-connected recordings, chords, synths, streams, broadcasts, and timer audio through a shared dependency-free output router.

- 2026-10-17: Version 237: Unified both SWF flip faces with the shared widget squircle and shell radius while isolating status typography from surface geometry.

- 2026-10-17: Version 236: Restored the SWF widget's Version 233-style rounded surface mask without a header while preserving the full-card info flip and creator bullet.

- 2026-10-17: Version 235: Restored the SWF widget's clean rounded clipping, moved its info animation to the entire bordered card, and fixed Back/Download hit testing by activating only the visible face.

- 2026-10-17: Version 234: Replaced SWF filenames with an uninterrupted player face and added a context-menu info flip showing file metadata plus Back and Download controls without restarting playback.

- 2026-10-16: Version 233: Added lazy-loaded, interactive Ruffle widgets for dropped SWF files with Ruffle splash, overlay, menu, download UI, and branding disabled.

- 2026-10-13: Version 232: Added a lazy `/playback` controller for simultaneously starting, stopping, pausing, and independently looping arrow-connected audio, voice-recording, and chord widgets while ignoring ordinary lines and keyboard synths.

- 2026-10-13: Version 231: Added a dependency-free bundled-command registry check that catches missing, duplicate, mismatched, and orphaned static command loaders while leaving future marketplace, private, and uploaded command sources independent.

- 2026-10-13: Version 230: Restored `/chord` to the frontend command list by loading its existing static command module again.

- 2026-10-09: Version 229: Made persisted line and arrow SVG geometry camera-stable by sampling tapered paths in world space and preserving higher-precision coordinates through zoom and rotation.

- 2026-10-09: Version 228: Added Tab-only canvas status badges under the version badge for current zoom, canvas rotation, and live item count in the active space.

- 2026-10-08: Version 227: Added a faint live arithmetic result suggestion for unfinished text calculations ending in `=`, accepted with Tab and dismissed by any other key.

- 2026-10-08: Version 226: Kept the loading overlay visible until the first canvas state is fully restored and rendered, avoided cached-space white starts, and made background shared-space validation swap state without a painted empty-world flicker.

- 2026-09-19: Version 225: Fixed Apple Pencil drawing on rotated canvases by keeping new SVG strokes in world orientation while preserving normal node rotation afterward.

- 2026-09-19: Version 224: Fixed Pencil drawing geometry so SVG nodes scale with canvas zoom and node resizing while retaining stable world-space bounds.

- 2026-09-19: Version 223: Added Apple Pencil-only pressure-sensitive SVG drawing nodes with smooth Flash-style outlines, standard node transforms and clipboard behavior, palette recoloring, persistence, realtime creation, and Agent/Mark preservation.

- 2026-09-18: Version 222: Moved Level after Bird's eye view, smoothed Level with the shared camera easing, and made mobile rotate mode use a center-anchored two-finger rotation gesture.

- 2026-09-18: Version 221: Added a mobile canvas rotate icon refresh, a Level canvas context-menu action, and center-anchored canvas rotation for desktop wheel rotation and mobile rotate mode.

- 2026-09-16: Version 220: Extended Mark's `/list` command so `/list <space link or path>` returns every active item in that space as a flat list of clickable node links, while keeping bare `/list` for the existing space directory.

- 2026-09-16: Version 219: Added `/clicker` integer tracker widgets with large plus/minus controls and live numeric output for calculation lines.

- 2026-09-14: Version 218: Lengthened `/iriver` Lyria generations and added client-side crossfades between stream generations using per-buffer gain ramps.

- 2026-09-14: Version 217: Tested `/iriver` smooth playback by slowing scheduled PCM buffers to 0.65x so slow stream delivery drains the queue less aggressively.

- 2026-09-14: Version 216: Increased `/iriver`'s playback reservoir substantially so slow Lyria/Netlify delivery causes less frequent underruns during testing.

- 2026-09-14: Version 215: Smoothed `/iriver` playback scheduling by avoiding artificial restart gaps when the buffer runs low and increased the startup/recovery buffer window.

- 2026-09-14: Version 214: Pointed `/iriver` directly at its Netlify function path to bypass stale `/api/iriver` rewrite behavior during audio streaming.

- 2026-09-14: Version 213: Removed unsupported raw Lyria websocket `audioFormat` and `sampleRateHz` fields from `/iriver` music generation config.

- 2026-09-14: Version 212: Added Blob decoding for `/iriver` Lyria websocket messages and surfaced the raw event data type in the debug probe.

- 2026-09-14: Version 211: Fixed `/iriver`'s Lyria websocket parser to decode binary setup/audio-control messages before JSON parsing in Netlify's Node runtime.

- 2026-09-14: Version 210: Made `/iriver` ignore its streaming flush silence in playback, report missing Lyria audio honestly, and added a JSON debug probe for upstream Lyria websocket status.

- 2026-09-14: Version 209: Added lazy-loaded `/iriver` as an endless prompt-based Lyria music widget with larger client-side PCM buffering and a dependency-free Netlify streaming bridge.

- 2026-09-13: Version 208: Kept the slash-command menu container inside a neat viewport margin and reset its scroll position to the top on initial command-list renders.

- 2026-09-13: Version 207: Added viewport-aware vertical scrolling to the slash-command menu so long command/template lists stay neat and selectable without overflowing the screen.

- 2026-09-13: Version 206: Added `/twimla` as a traced equation-path synth whose playhead and audio both follow the same selected graph path, preserving `/flufi` as its own equation-wave variant.

- 2026-09-13: Version 205: Added `/flufi` as a separate equation-graph synth for explicit `y=f(x)`, explicit `x=f(y)`, and implicit `left=right` formulas, preserving `/tuwer` as the existing waveform synth. Hardened implicit contour drawing against odd crossing counts.

- 2026-09-13: Version 204: Anchored pasted node groups at the latest mouse pointer position and moved node clipboard payloads into Skydive-specific clipboard formats with an empty plain-text flavor to avoid leaking node JSON into unrelated editors.

- 2026-09-13: Version 203: Added node-level copy/paste/duplicate shortcuts for selected canvas nodes, including cross-space clipboard payloads. Also added a saved `/tuwer` loop-speed slider with very slow playback support and global Escape deactivation for active Tuwer widgets. Bumped `tuwer` to 1.0.2.

- 2026-09-12: Refined `/tuwer` with container-scaled graph drawing, a traveling playhead dot, simultaneous active synth layers, and balanced formula slash-command capture. Bumped `APP_VERSION` to 202 and `tuwer` to 1.0.1.

- 2026-09-12: Added lazy-loaded `/tuwer`, a dependency-free graphed-function synth widget with formula preview, keyboard activation, and semitone key mapping. Bumped `APP_VERSION` to 201 and added `tuwer` command registry metadata.

- 2026-09-06: Added Shift+Arrow shortcuts to smoothly align multi-selected nodes to the matching selection rectangle edge, using rotated node corners and selection-space geometry so canvas and node rotation stay correct. Bumped `APP_VERSION` to 194.

- 2026-09-05: Smoothed the reader page-turn by replacing the clipped live DOM cover with an exact bitmap cover prepared alongside the peel snapshot, avoiding per-frame EPUB repaint stalls. Bumped `APP_VERSION` to 193.

- 2026-09-05: Fixed the reader page-turn start by holding the old page in a static cover while the next page commits underneath, and clipping the WebGL peel to the curling strip so text no longer jumps before the animation. Bumped `APP_VERSION` to 192.

- 2026-09-05: Made Canvas UI Peel the primary reader animation with visible-chapter capture and the previous CSS turn as fallback. Verified real book 2, reverse turns, selection safety, and forced GPU/capture failures. Bumped `APP_VERSION` to 191.

- 2026-09-05: Paginated `/book` with line-safe CSS columns, reader-only paper turns, margin-only swipes, selection-safe arrow navigation, equal-width Mark, and character-anchor position restoration. Preserved translucent highlight colors in the session API. Bumped `APP_VERSION` to 190.

- 2026-08-31: Restored `/rec` WaveSurfer loading to the direct known-good container path, moved freeze-and-scale behavior to after waveform readiness, disconnected post-ready WaveSurfer resize redraws, and added a bounded load watchdog so stuck long-file renders retry or fall back honestly. Bumped `APP_VERSION` to 170 and `rec` to 1.0.11.
- 2026-08-31: Removed timeout-based `/rec` waveform fallback so long files can finish WaveSurfer decoding, keeping fallback only for real pre-ready errors; tightened recorder layout containment for long filenames. Bumped `APP_VERSION` to 169 and `rec` to 1.0.10.
- 2026-08-31: Made `/rec` playback readiness truthful: uploaded audio shows loading until WaveSurfer is ready, falls back to native playback after bounded pre-ready waveform retries/timeouts, and labels fallback as playback-only. Bumped `APP_VERSION` to 168 and `rec` to 1.0.9.
- 2026-08-31: Added bounded `/rec` WaveSurfer waveform retries before ready, while preserving the draw-once/no-redraw path after successful waveform render. Bumped `APP_VERSION` to 167 and `rec` to 1.0.8.
- 2026-08-30: Center-anchored the fixed `/rec` WaveSurfer surface so CSS zoom scaling no longer drifts vertically or clips out of the waveform slot. Bumped `APP_VERSION` to 157 and `rec` to 1.0.7.
- 2026-08-30: Fixed the frozen `/rec` waveform surface to let WaveSurfer fill the fixed parent once instead of rendering a zero-width `fillParent: false` waveform. Bumped `APP_VERSION` to 156 and `rec` to 1.0.6.
- 2026-08-30: Changed `/rec` WaveSurfer playback waveforms to render once inside a fixed-size surface and scale with the widget instead of redrawing after zoom. Bumped `APP_VERSION` to 155 and `rec` to 1.0.5.
- 2026-08-30: Reworked `/rec` waveform zoom handling to preview layout changes with a cheap CSS scale and debounce the expensive WaveSurfer redraw until zoom settles. Bumped `APP_VERSION` to 154 and `rec` to 1.0.4.
- 2026-08-30: Added a command post-render hook and used it to resize `/rec` WaveSurfer waveforms during layout zoom without touching transform-only scaling. Bumped `APP_VERSION` to 153 and `rec` to 1.0.3.
- 2026-08-30: Updated widget and book highlight red, blue, purple, and gray palette colors to translucent hex values, aliased prior saved colors forward, and bumped `APP_VERSION` to 151.
- 2026-08-23: Updated the soft-green widget color to `#ecfce8`, mapped prior green widget colors to the new shade, and bumped `APP_VERSION` to 143.
- 2026-08-23: Added `text-decoration-thickness: from-font` to external link widget labels, made computed widget button colors render at 44% alpha, and bumped `APP_VERSION` to 142.
- 2026-08-23: Updated the soft-green widget color to `#e8fced`, preserved old saved green widget state through a color alias, set links to use `text-decoration-thickness: from-font`, and bumped `APP_VERSION` to 141.
- 2026-08-15: Made the shared widget shell radius override apply to external-link widgets too, so link widgets match command widget corner radii. Bumped `APP_VERSION` to 121.
- 2026-08-15: Added a dedicated shared `--widget-button-radius` set to pill-round corners for command and external-link widget buttons, leaving the hand-tuned shell/control radii intact. Bumped `APP_VERSION` to 120.
- 2026-08-15: Increased shared widget shell/control radii while keeping progressive squircle corner rendering, making command widgets and external-link widgets feel more Apple-like. Bumped `APP_VERSION` to 119.
- 2026-08-15: Added progressive `corner-shape: squircle` styling for command widget shells, controls, and external link widgets so supported browsers render Apple-like continuous corners while older browsers keep the existing border-radius fallback. Bumped `APP_VERSION` to 118.
- 2026-07-11: Reduced `/chord` zoom jitter by replacing the string strip's CSS grid with fixed-width flex cells and rendering plain text instead of native inputs outside edit mode. Bumped `APP_VERSION` to 102 and `chord` to 1.0.2.
- 2026-07-11: Refined `/chord` editing UX: added title, Save label while editing, same-size fret/tuning inputs, left-to-right keyboard traversal, arrow-key navigation/value stepping, and removed nested active-string transform to reduce zoom flicker. Bumped `APP_VERSION` to 101 and `chord` to 1.0.1.
- 2026-07-11: Added isolated `/chord` command widget in `commands/chord.js`: parses six guitar-tab fret values, uses editable E A D G B E tuning, plays a lightweight Web Audio strum with active-string highlighting, and bumps `APP_VERSION` to 100.
- 2026-07-11: Replaced fixed shared-space polling with adaptive polling: idle spaces back off from 2s to 30s, hidden tabs stop polling, and focus/visibility resumes with an immediate refresh. Bumped `APP_VERSION` to 99.
- 2026-07-11: Disabled OpenClaw completely to stop function overuse: removed its Mark UI path, route rewrites, bridge npm script, function, bridge script, and README configuration mentions; `/api/openclaw` now returns a cheap static 404. Bumped `APP_VERSION` to 98.
- 2026-07-11: Added a short human-facing `README.md` describing the app, repo layout, local Netlify Dev flow, main environment variables, and lightweight development conventions.
- 2026-07-11: Clarified the README intro around Skydive's core ZUI idea: an unlimited-feeling zoomable canvas for moving between details and large thought maps.
- 2026-07-11: Added a brief README note that user accounts are created through Mark at `/mark`, with nickname-first registration, optional hidden password input, MongoDB-backed sessions, and node attribution.
- 2026-07-11: Expanded the README with short newcomer sections for canvas features, slash-command widgets, files/audio, math lines, Mark/agent capabilities, shared-space URLs, shortcuts, and context menus.
- Global instruction: Increment `APP_VERSION` in `index.html` by 1 for every commit.
- Global instruction: Every commit message must start with the bumped app version, in the form `Version 123: commit message`, and every commit must bump `APP_VERSION`.
- Global instruction: Treat Netlify Functions as a scarce shared resource. Avoid unattended polling, recursive retries, broad loops, or background flows that can keep invoking functions; prefer bounded operations, backoff, visibility/focus gates, and cheap deterministic exits.
- 2026-07-11: Kept `package-lock.json` as the canonical dependency lockfile and ignored local dependency artifacts: `node_modules/`, `.pnpm-store/`, and fallback-generated `pnpm-lock.yaml`.
- 2026-07-09: Added a deterministic Mark router for the full Skydive Agent Interface surface: manifest/capabilities, read, create text/command nodes, update/move/resize/delete, align/distribute, link text, and safe replace-state refusal. Bumped `APP_VERSION` to 95.
- 2026-07-09: Added deterministic Mark node text search for queries like "items that say 'test'", surfaced non-JSON HTTP errors in `/mark?debug=true`, compacted search result history, and bumped `APP_VERSION` to 94.
- 2026-07-09: Slimmed Mark's model prompt by removing always-included Agent manifest JSON, added deterministic routing for nodes created today, compacted Skydive result history before sending future model context, and bumped `APP_VERSION` to 93.
- 2026-07-09: Made Mark debug output preserve every Google model attempt, added deterministic recovery replies for capability/status questions during transient Google failures, stripped debug JSON from future Mark history, and bumped `APP_VERSION` to 92.
- 2026-07-09: Added Mark debug mode at `/mark?debug=true` so flaky Google-model failures can include the serialized underlying error, displayed the shared `APP_VERSION` in Mark with Tab, and bumped `APP_VERSION` to 91.
- 2026-07-09: Disabled native browser zoom across Skydive pages, including mobile double-tap zoom, Safari native gestures, and desktop browser zoom shortcuts. Bumps `APP_VERSION` to 90.
- 2026-07-04: Added a mobile toolbar delete button for selected nodes. It reuses the existing soft-delete/autosave/history path, disables itself when the mobile selection is empty, and bumps `APP_VERSION` to 87.
- 2026-07-04: Added a persistent `titleHook.nodeId` space-state field. Right-clicking any node and choosing "Hook node to window title" makes that node own `document.title`; text nodes use their live text, calc variables update through the existing calc path, and command widgets can expose `getTitle(state)` for cleaner dynamic tab titles. Timer and stopwatch titles refresh once per second.
- 2026-07-04: Moved title-hook refresh onto a tiny Worker-backed ticker, with interval fallback and visibility/focus catch-up, so hooked timers keep updating the tab title while Skydive is inactive.
