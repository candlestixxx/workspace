# CDP sync — Muse workspace ↔ Meta Muse (Facebook/muse.ai) ↔ Gemini ↔ ChatGPT

One workspace, same context everywhere. This chat (Muse Code) owns the files;
web chats get the same `SYNC_CONTEXT.md` pack and propose changes back as text.

## Port: 9334 (not 9333)

You asked for 9333. At build time 9333 was FREE, then `msedge.exe` (PID 19696) took
`127.0.0.1:9333` as a non-CDP listener (`/json/version` does not answer), and 9222/9223
are also occupied by non-CDP listeners. Edge was not killed (it is not ours).
9334 was verified FREE, so both scripts use **9334**. To change it, edit `--port`
in both files consistently.

## Run it (3 steps, you do the login)

```powershell
# 1. Launch the dedicated CDP Chrome (separate profile in cdp-sync/chrome-profile/)
powershell -ExecutionPolicy Bypass -File cdp-sync\start-cdp.ps1

# 2. In THAT Chrome window, log in manually to muse.ai (Meta Muse), Gemini, ChatGPT.
#    Facebook/Meta login is yours alone - no script sees or types your password.
#    Open/keep one tab per chat, start a new thread named "WS — Planning" (see SYNC_CONTEXT.md §6).

# 3. Fill (not send) the starter prompt + pack into each open composer:
node cdp-sync\inject-context.mjs
node cdp-sync\inject-context.mjs --dry-run   # check CDP + prompt size without touching tabs
```

Then review each tab and press **Send yourself**. The injector never submits and
skips login pages (`LOGIN_PAGE`), missing composers (`NO_COMPOSER` → paste manually).

## What gets synced

- `SYNC_CONTEXT.md` at the workspace root: submodule table + commits, HANDOFF state,
  open TODOs, merge/documentation rules, side-chat naming (§6), starter prompt (§7).
- Same thread names on every platform: `WS — Planning`, `WS — <submodule>`,
  `WS — Sync & Merges`, `WS — Review`.
- Flow back: web chats end with a HANDOFF snippet; paste it into this Muse Code
  chat, which applies it to the real files and regenerates the pack.

## Limits

- No Facebook/Gemini/ChatGPT account access exists outside your manual login in the
  CDP profile; there is no API sync for personal chats. The profile persists under
  `cdp-sync/chrome-profile/` (add it to `.gitignore` before committing — it holds cookies).
- Site markup changes break composer detection; the fallback is always manual paste
  of `SYNC_CONTEXT.md` + its §7 starter prompt.
