# Changelog

## [Unreleased]

## [0.2.11] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.2.10] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.9] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.8] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.7] - 2026-12-15

### Fixed

- Maintenance metadata refresh: version bump and README/changelog alignment; no runtime behavior change.

## 0.2.6 — 2026-10-31

- Docs: mark the package FROZEN in maintenance mode; no code change.

## 0.2.5 — 2026-10-18

- Refresh snapshot to the 30-result network-isolated pilot.
- No client behavior change.

## 0.2.4 — 2026-10-18

- Render E2 provisional and unrated candidate rows; never show a rank for them.
- Refresh snapshot to the 30-result sandboxed pilot.
- Fix slot registration, package exports, icon metadata and inject edges.

## 0.2.3 — 2026-10-18

- Use absolute raw URLs for README images so npm renders them.

## 0.2.2 — 2026-10-18

- Family-style README with hero image and animated demo.
- Add `docs/assets` to the package so npm renders the README images.
- No scoring or client behavior change.

## 0.2.1 — 2026-10-18

- Snapshot the first signed E2 pilot: 41 E0/unrated + 1 E2 provisional null.
- Clarify that "no positive measured" is different from "no measured at all".
- No local scoring and no prior-only #1.

## 0.2.0 — 2026-10-18

- Brand the consumer as part of `dsh-score`.
- Show GOE (`E0`–`E5`) and `unrated`; no prior-only `#1` or quality rank.
- If a surface has no positive measured result, render "No measured evidence yet" instead of prior cards.
- Relabel confidence as evidence completeness; show the discovery score separately.

## 0.1.1 — 2026-10-18

- npm-first install docs and live registry links.
- Add Chinese README; document Gitee and GitCode mirrors.

## 0.1.0 — 2026-10-18

- Initial public release.
- Settings → Plugins → Community Bench tab.
- Reads the public `dsh-attention-index` registry; no local scoring.
- Bundled snapshot fallback when the live registry is unreachable.
