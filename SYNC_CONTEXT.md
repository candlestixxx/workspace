# Workspace Sync Context Pack — candlestixxx/workspace

> Single source to paste/upload into every side chat so Muse (this workspace chat),
> Meta Muse on Facebook / muse.ai, Gemini, and ChatGPT all work from the same facts.
> Regenerate from README.md / HANDOFF.md / MEMORY.md / TODO.md / STRUCTURAL_MAP.md / VISION.md / ROADMAP.md — do not hand-edit facts here.
> Generated: 2026-11-23 · Workspace version: v1.0.50 · CDP port: 9334 (9333 is occupied by Edge, not CDP — see cdp-sync/README.md)

## 1. What this workspace is

Centralized monorepo / orchestration hub at `github.com/candlestixxx/workspace` (main).
28 submodules: 26 under `candlestixxx` + HyperNexusllc/HyperNexus + UnitedBeatsLLC/unitedbeats_site.
Mission (VISION.md): unified governance, autonomous forward/reverse merge reconciliation,
upstream awareness for robertpelloni forks, continuous documentation.

## 2. Submodules (STRUCTURAL_MAP.md, verified 2026-11-14 v1.0.50)

| # | Submodule | Commit | Note |
|---|-----------|--------|------|
| 1 | brokeragentworkflow | a12a677 | Agent orchestration, Python + Vue/Capacitor |
| 2 | excel-legacy-leadgen | d271c64 | Legacy lead pipeline, primary `master` |
| 3 | explorerexedecompiled | 72262c0 | Explorer EXE decompilation |
| 4 | forclosureworkflow | 357b3eb | Foreclosure CRM |
| 5 | leadG | c6f2825 | Lead gen (VoiceForge AI), Next.js + Prisma |
| 6 | p2p_service_marketplace | faf0acb | P2P marketplace |
| 7 | re-agent-workflow-media-1 | 8746bec | RE agent media |
| 8 | realestatecrm | 9765060 | RE CRM v0.63.0, remote normalized SSH→HTTPS |
| 9 | realestateleadcaller | d42a4a2 | Lead calling; check `src/proxy.ts` removal (TODO open) |
| 10 | skillzhub | 00f7885 | Skills platform |
| 11 | socialmediacontentplanner | 10b09e5 | Content planner |
| 12 | techno_platform_detroit | 8231ad6 | Detroit techno platform v5.8.0 |
| 13 | theta-data-api | ef15c6f | Theta blockchain API |
| 14 | ultratrader | 89e877e | Trading automation, primary `master` |
| 15 | LegacyLeads | a8c4e3f | Legacy leads |
| 16 | crowdsourced_dance_club | 27a95d7 | robertpelloni fork, upstream synced v3.5.x |
| 17 | Prank-Deck-AI | a85b2b5 | Prank deck AI, vite port 5173 |
| 18 | bobgui | 9bea319 | robertpelloni/bgtk fork, 12,833 behind — ignored (full GTK upstream) |
| 19 | hyperharness | 50c8826 | robertpelloni fork, 169 behind — monitor-only, 800MB+, clone `--depth 1` |
| 20 | aicrm | c719013 | Agentic RE CRM, Next.js |
| 21 | psychedelic-speech-engine | b5fa4d4 | Speech-to-music video |
| 22 | HyperNexus | e7aba5994 | Orchestration kernel v1.0.29 (HyperNexusllc) |
| 23 | suno-api | a5d6990 | Local Suno backend (forked to candlestixxx) |
| 24 | lumbros.me | 16261e0 | Site |
| 25 | unitedbeats | 3d777a1 | United Beats LLC site |
| 26 | pulse-dashboard | efd1c92 | Real-time broadcast dashboard |
| 27 | HyperNexus VRL-1 | 0ab941f | Multi-tenant API gateway / secret vault |
| 28 | realestateprototype | 6990db1 | RE prototype, canonical `main` (remote default `master`) |

Plus root-only dirs on disk not in the 28: bobtrader (gitignored), FOOM-AI-CRM, VR1, etc. — treat STRUCTURAL_MAP.md as authoritative for submodules.

## 3. Current state (HANDOFF.md v1.0.49, 2026-11-12)

- Sync cycle done: fetched root + 25 submodules, FF 6, forward-merged 3 feature branches + 1 upstream sync, pushed. All 25 then at 0 ahead / 0 behind origin primary.
- Recovery point: `refs/tbh/recovery/before-discard/20261112T185836Z-353`.
- Concurrent Protocol automation is active — re-fetch immediately before any push; reconcile rejections with a merge, never force-push.
- Ignored upstreams: bobgui→bgtk (12,833 ahead, full GTK) and hyperharness (169 ahead) per upstream-feature clause.
- Disk ~24GB free (2026-11-12); HyperNexus vendor submodules deliberately uninitialized.

## 4. Open work (TODO.md)

- [ ] Large-repo fetch `invalid index-pack output` — blocks bobgui→bgtk and hyperharness upstream merges (network/proxy, not disk).
- [ ] Monitor submodule drift; periodic reconciliations.
- [ ] Clean hyperharness nested submodules (34, many stale).
- [ ] Verify realestateleadcaller `src/proxy.ts` removal intentional (replaced by SSE route).
- Long term: automated Intelligent Merge tool, standardized CI/CD, sparse checkout, shared types lib, Bazel/Nx evaluation.

## 5. Rules every chat must follow (MEMORY.md)

- Documentation-first: every change reflected in CHANGELOG.md, STRUCTURAL_MAP.md, HANDOFF.md.
- Zero-divergence target: feature branches 0:0 with primaries after each merge cycle; FF preferred, ort strategy on divergence.
- Stash local changes before merges, restore after. Root tracks exact submodule commit hashes.
- Never gitignore session/memory files: `.hypercode/`, `.hypernexus/`, `.jules/sessions/`, `.claude/`, MEMORY.md, HANDOFF.md, CHANGELOG.md, ROADMAP.md, TODO.md, VERSION.md, IDEAS.md, VISION.md.
- Conflict patterns: VERSION.md → accept bump + preserve feature; package-lock.json → regenerate; .gitignore → preserve session entries.
- Known constraints: hyperharness `--depth 1` only; bobgui fetch pulls 300+ GTK tags (use `--no-tags`); realestatecrm/leadG/brokeragentworkflow often have local dev edits.

## 6. Side-chat coordination (the agreement for all platforms)

Use the SAME thread naming and starter prompt everywhere. One topic = one thread name on every platform, so threads line up:

| Side chat (same name everywhere) | Use for | Never for |
|---|---|---|
| `WS — Planning` | Roadmap, merges plan, prioritization | Writing code |
| `WS — <submodule>` e.g. `WS — aicrm` | Work on that one submodule only | Cross-repo changes |
| `WS — Sync & Merges` | Forward/reverse merge cycles, divergence audits | Feature work |
| `WS — Review` | Diff/PR review, test results | New features |

Rules:
1. Start every new side chat by pasting §7 (starter prompt) + this file (or uploading it).
2. End every working session by updating HANDOFF.md + TODO.md in THIS workspace chat (Muse Code) — web chats have no filesystem; they propose, this chat commits.
3. Web chats (Meta Muse/Facebook, Gemini, ChatGPT) must not invent commits, versions, or file contents — if it is not in this pack, they must say `not in sync pack`.
4. When this pack changes (new HANDOFF), re-paste §7 into each live side chat and say `sync pack updated to v<workspace version>`.

## 7. Starter prompt — paste this first in every side chat

```text
You are a side chat for the candlestixxx/workspace monorepo (28 submodules, v1.0.50).
I will paste/upload SYNC_CONTEXT.md — treat it as the only source of truth for workspace
state, submodule commits, open TODOs, and merge rules. If something is not in the pack,
say "not in sync pack" instead of guessing. This thread is named "WS — <topic>": stay
inside that topic. You have no filesystem access: propose changes as diffs/text for me
to apply in Muse Code, and end with a short HANDOFF update I can paste back there.
Confirm by restating: workspace version, this thread's topic, and the 3 open TODO items.
```

## 8. Platform notes

- **Muse Code (this chat)**: owns the filesystem, git, builds, tests, CDP scripts in `cdp-sync/`. Source of truth lives here.
- **Meta Muse (Facebook / muse.ai)**: planning + long-form reasoning side chats. User logs in manually in the CDP Chrome profile (port 9334) — no password is ever given to any script.
- **Gemini**: research / second-opinion side chats, same thread names.
- **ChatGPT**: review / alternative-implementation side chats, same thread names.
- **CDP**: `cdp-sync/start-cdp.ps1` launches a dedicated Chrome profile on 9334; `cdp-sync/inject-context.mjs` opens the three chats and fills the starter prompt. It never types passwords or submits login forms.
