# Workspace TODO

## High Priority
- [x] v1.0.51: Fetched root + all submodules (recursive); not a fork (no upstream). FF 12 first-party submodules (LegacyLeads +6, forclosureworkflow +13, socialmediacontentplanner +13, unitedbeats +7, leadG +6, explorerexedecompiled +3, re-agent +2, brokeragentworkflow/excel-legacy-leadgen/p2p/psychedelic/techno +1 each). Forward-merged realestatecrm FOOM-AI-CRM (+2, src/lib/universal multi-agent) into main. Reverse-merged (caught up) 49 redundant Jules/dependabot/feat branches. Retained uncommitted work: aicrm prototype (server.js/public/BUSINESS_PLAN) + .gitignore conflict fix + reverse-merge origin/main v0.14.17 (no regression); memory/session stores committed in realestateleadcaller/realestateprototype; HyperNexus local-v1.0.3-work (+6) backed up to remote. Regenerated STRUCTURAL_MAP (34 top-level). Version 1.0.50->1.0.51.
- [x] v1.0.49: FF 6 submodules (HyperNexus v1.0.29 +132 with local session files preserved aside, explorerexedecompiled, LegacyLeads, forclosureworkflow, skillzhub, realestatecrm v0.63.0); forward-merged broker planner, techno v5.8.0, skillzhub dependabot; crowdsourced upstream v3.5.x synced; pushed 4 submodules + root. No reverse merges needed (all remaining branches ancestors; one empty-commit branch redundant).
- [x] v1.0.48: HyperNexus updated to v1.0.21 (go/NUL resolved upstream; local v1.0.3 preserved in local-v1.0.3-work); fast-forwarded 7 submodules (realestatecrm +87, socialmediacontentplanner +11, leadG +10, forclosureworkflow +8, re-agent +6, LegacyLeads +4, explorerexedecompiled +2); pushed root. HyperNexus push still blocked by LFS budget.
- [x] v1.0.47: fast-forwarded 5 submodules (realestatecrm +34, forclosureworkflow +2, socialmediacontentplanner +2, LegacyLeads +2, re-agent +1); forward-merged skillzhub dependabot (8-pkg bump); HyperNexus still blocked (go/NUL); pushed skillzhub + root.
- [x] v1.0.46: fast-forwarded 8 submodules (aicrm/forclosureworkflow/leadG/re-agent-workflow-media-1/socialmediacontentplanner/LegacyLeads/realestateleadcaller/realestateprototype); realestatecrm ff 288 + preserved Script.mjs improvements (b967c1c); forward-merged 4 feature branches (skillzhub dependabot, techno_platform v5.5.0, p2p docs, brokeragentworkflow v0.49.0); HyperNexus blocked (remote force-pushed + invalid go/NUL path); pushed 5 submodules + root.
- [x] v1.0.45: verified all 24 submodules at latest origin commit; disk freed (22GB); no new feature merges; docs + push.
- [x] v1.0.44: commit realestatecrm MyPlus Neighborhood → Lofty pipeline scripts (`b5efa0f`); record stale pointers (psychedelic-speech-engine `b5fa4d4`, suno-api `a5d6990`); push root + realestatecrm. Full fetch deferred (disk 100%, 2.8GB free).
- [x] Free up disk (22GB free as of v1.0.45).
- [x] Add all missing repos as submodules (20: Prank-Deck-AI, bobgui, hyperharness added v1.0.19).
- [x] Execute forward merge cycle v1.0.23: 12 feature branches across 11 submodules.
- [x] Execute reverse merge cycle v1.0.23: 35+ feature branches across 14 submodules.
- [x] Recover hyperharness from broken state (deinit + shallow clone, v1.0.23).
- [x] Create missing documentation: VISION.md, MEMORY.md, DEPLOY.md, IDEAS.md (v1.0.23).
- [x] Commit and push root repo changes (documentation, submodule pointers) — v1.0.37.
- [ ] **Resolve large-repo fetch** (`invalid index-pack output`) — persists in v1.0.45 even with 22GB free (network/proxy, not disk). Blocks robertpelloni upstream merges for bobgui→bgtk (1472 behind) and hyperharness (146 behind).

## Maintenance
- [x] Review root execution scripts — none present at root level.
- [ ] Monitor submodule drift and schedule periodic reconciliations.
- [x] Add AI tool session directories to `.gitignore` in relevant submodules.
- [x] Rebuild submodule structural map after pointer changes (v1.0.23).
- [x] Handle local dev modifications: leadG (.gitignore), realestatecrm (notification center + MLS scrub), brokeragentworkflow (.gitignore), aicrm (full buildout) — v1.0.35.
- [ ] Clean up hyperharness nested submodules (34 submodules, many stale).
- [x] Sync robertpelloni upstream for crowdsourced_dance_club + auto_dj_script (v1.0.36).
- [x] Push aicrm v0.13.0 + psychedelic-speech-engine engine implementation (v1.0.36).
- [x] Add suno-api submodule + forward-merge skillzhub dependabot js-yaml bump (v1.0.37).
- [x] Forward-merge 7 feature branches across 7 submodules; skip 3 redundant/regressive (v1.0.38).
- [ ] Review realestateleadcaller merge — verify `src/proxy.ts` removal intentional (replaced by SSE route).
- [x] Integrate Prank-Deck-AI `init-safe-architecture` visual analyzer WITHOUT core-orchestrator deletion (v1.0.39).
- [x] Forward-merge psychedelic-speech-engine workspace-isolation + `--voice` feature branch (v1.0.39).
- [x] Forward-merge psychedelic-speech-engine `--prompt-style` + `--subtitle-style` (v1.2.0) (v1.0.40).
- [x] Push aicrm MLS/Realcomp status sync + property creation fields (v1.0.40).
- [x] Commit aicrm help center / onboarding tour / color wheel WIP (v1.0.39).
- [x] Forward-merge brokeragentworkflow (Broker Workflow Phase 46 + Native Plugin v0.45.0), p2p interactive maps, + 4 docs/maintenance branches; commit aicrm Inngest/agents + pse batch_links + realestatecrm command palette (v1.0.41).
- [x] Forward-merge skillzhub FFprobe Go + dependabot, techno_platform_detroit Event Reviews, socialmediacontentplanner worker, pse BPM shaders; fork suno-api → candlestixxx to preserve 5 Suno fixes (v1.0.43).
- [x] Free disk space (22GB free as of v1.0.45); bgtk/hyperharness sync still blocked by fetch error.
- [x] Forward-merge 9 branches across 7 submodules (brokeragentworkflow v0.46-0.48, excel Next.js UI, forclosureworkflow dashboard/S3, re-agent v2.14-2.15, skillzhub Edge/WebCrypto + dependabot, techno DM v5.1-5.3, pse v1.5.0 Gradio/Docker/audio-reactive); skip aicrm Phase2/3 (already in main), realestateprototype Next.js migration, socialmediacontentplanner lockfile churn, Prank-Deck-AI competing branches (v1.0.42).

## Long Term
- [ ] Implement automated "Intelligent Merge" tool for future syncs.
- [ ] Standardize CI/CD across 20 submodules.
- [ ] Explore sparse checkout for large monorepo clones.
- [ ] Consider cross-submodule shared library extraction (@workspace/shared-types).
- [ ] Evaluate Bazel/Nx for unified build orchestration.
