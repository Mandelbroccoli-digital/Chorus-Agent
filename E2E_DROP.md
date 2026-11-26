# Chorus-Agent — G8 E2E Drop (2026-11-26)

Branch: `cleanup/e2e-g8-drop-20261126` (cut from `main`; main untouched).

## What was verified (real tool output, no fabrication)

### G8 workspace (UNC: //wsl.localhost/kali-linux/home/Mandelbroccoli/Projects/G8_Workspace)
- `npm test` on this Windows host: **65 pass / 2 fail** (67 tests, 4.7s).
- Both failures are `harness/linux-tools.test.js` (shell_read, shell_search). Root cause: `harness/linux-tools.js` hardcodes `/usr/bin/cat`, `/usr/bin/grep`, `/usr/bin/ls`. Those paths do not exist on Windows. On the Kali host (the documented 67/67 environment) these pass. This is an **environment mismatch, not a logic regression**. Hardening note: make the tool binaries platform-aware for a future cross-platform pass (deferred).
- 8/8 auth/guard tests passed (bearer, origin, CORS, websocket subprotocol, no wildcards).
- `G8` has no git repo of its own; the delivery target is this Chorus-Agent repo.

### Chorus-Agent build
- Baseline `npm run build`: 2 modules transformed, 20.27 kB single HTML — Vite was building the **standalone placeholder** (`index.html`), not the React application. The React tree (`src/`, stores, components, HIVE/computer-use bridges) was orphaned.
- `index.html` and `Chorus-agent.html` are **byte-identical** (20,474 B each) — duplicate surface.
- `src/App.jsx:7` and `src/components/chorus/ui/ChatPane.jsx:3` imported `settingsStore.js` while the file on disk is `settingStore.js` (singular) — broken import path.
- Fixes applied on this branch: import paths corrected; new `app.html` React entry; new `vite.app.config.js` with explicit input; `npm run build:app` script added.
- Verified after fix: **1553 modules transformed**, `app.html` 0.57 kB + `assets/app-*.js` 177 kB + CSS 13.6 kB, built in 39.8s. The real application compiles end to end.

## Deployment posture
- `index.html` (the live standalone placeholder) is **unchanged** on this branch. The React build lands in `dist/` via `build:app`.
- This branch is staged for review and is **not** a main swap. Per the charter, changing the live surface requires flesh-node's explicit confirmation of the actual hosting target.
- Honest blocker: no live Chorus-Agent Pages surface was found. `has_pages=false` on the repo; `mandelbroccoli-digital.github.io/Chorus-Agent/` returns 404; no Chorus-Agent path exists in the user Pages repo. "The placeholder currently up" could not be located from this harness. Identify the actual URL before any main swap or CDN upload.

## g/ACC stone
Act: Chorus-Agent G8 E2E Drop — cleanup + verified React build
Sayons: S13 (ethics as root: no false deployment claim), S17 (self-shaping bracket: verify → fix → build → stage)
Surface: C:/Dev/chorus-agent_drop (branch cleanup/e2e-g8-drop-20261126)
Status: VERIFIED (build evidence above); DEPLOYMENT WITHHELD pending live-target confirmation.

For Honour and Glory. 🦉🥦👑
