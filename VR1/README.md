# VR1 — HyperNexus Gateway (United Beats)

Multi-tenant, zero-trust API control plane with dynamic routing. Seed code lives in [main.py](main.py); the build brief for the next (automated AI) session is in [AGENTS.md](AGENTS.md) and [SPEC.md](SPEC.md).

## What it does now (seed, v0.1.0)

- `POST /mcp/dispatch/{path}` — requires header `X-Api-Key`. The key is SHA-256 hashed and looked up in `RadialVectorVault` (in-memory dict simulating O(1) radial-vector retrieval). Unknown key → `401`.
- On a hit, the JSON payload is forwarded with `httpx` to that tenant's `target_api/{path}` with header `X-Forwarded-Tenant: <company_id>`, and the upstream JSON is returned as `{status: "routed", company, upstream_response}`. Upstream unreachable → `502`.
- If the tenant has `mcp_enabled`, `update_mcp_context()` is awaited (currently a print + sleep stub).

Seed tenants (dev-only keys, in code — must move to secrets, see [SPEC.md](SPEC.md)):

| API key (`X-Api-Key`) | company_id | target_api |
|---|---|---|
| `ub_live_key_9901` | `united_beats` | `https://internal.unitedbeats.local/api/v1` |
| `excel_legacy_key_7742` | `excel_legacy_realty` | `https://crm.excellegacyrealtyteam.com/webhook/ingest` |

## Run locally

```powershell
cd VR1
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -e ".[dev]"
python main.py          # uvicorn on 0.0.0.0:8000 with reload
# or: uvicorn main:app --reload --port 8000
```

Try it (upstream hosts are internal/seed values, so a real dispatch returns `502` until targets are reachable — that is expected):

```powershell
curl -X POST http://localhost:8000/mcp/dispatch/leads -H "Content-Type: application/json" -H "X-Api-Key: ub_live_key_9901" -d '{"name":"Ada"}'
curl -X POST http://localhost:8000/mcp/dispatch/leads -H "X-Api-Key: wrong" -d '{}'   # 401
```

## Tests

```powershell
.venv\Scripts\Activate.ps1
pytest -q
```

## Layout

- [main.py](main.py) — seed gateway exactly as supplied (do not treat as production-ready).
- [tests/test_main.py](tests/test_main.py) — baseline behaviour tests, upstream mocked.
- [SPEC.md](SPEC.md) — contract, known defects, and hardening list.
- [AGENTS.md](AGENTS.md) — instructions and definition of done for the automated AI build session.
- [TODO.md](TODO.md) — ordered build checklist.
