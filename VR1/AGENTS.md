# AGENTS.md — instructions for the automated AI build session

You are building **VR1 — HyperNexus Gateway (United Beats)** from the seed in this repo. Read this file, [SPEC.md](SPEC.md), [README.md](README.md), and [TODO.md](TODO.md) before editing anything.

## Ground rules

- Work only inside this repo (`VR1/`). Do not edit the parent workspace or other submodules.
- Preserve the contract in [SPEC.md](SPEC.md): endpoint, header, status codes, and response shapes, unless a TODO item explicitly changes them. Existing tests in [tests/test_main.py](tests/test_main.py) pin that contract — keep them passing; add tests for every behaviour you add or fix.
- Secrets: never commit `.env`, tokens, API keys, or connection strings. Config comes from environment variables (see [.env.example](.env.example)). If you find a real-looking secret in source, remove it and flag it for rotation in your final report.
- No network calls to the seed tenant targets in tests — mock `httpx` as the existing tests do. The seed targets are internal/example hosts.
- Keep changes small and in TODO order. Do not add a UI, new tenants, or new auth schemes.

## Setup

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -e ".[dev]"
pytest -q
```

## Definition of done

- [ ] Every item in [TODO.md](TODO.md) is done or explicitly deferred with a reason in the final report.
- [ ] `pytest -q` passes, including new tests for each fixed defect (non-JSON upstream, bad body, `/health`, env-based tenant config, timeout vs connect error if implemented).
- [ ] `python main.py` starts and: bad key → 401, missing key → 422, valid key with unreachable upstream → 502 (verify with curl, quote the output).
- [ ] README run/test instructions still match reality.
- [ ] `git status` shows no `.env`, `.venv`, or cache files staged.

## Final report format

List: files changed, tests run with results, curl checks with actual output, secrets/config items needing human rotation, and anything deferred.
