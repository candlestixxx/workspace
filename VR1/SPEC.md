# VR1 Spec — HyperNexus Gateway

Status: seed v0.1.0 in [main.py](main.py). This spec is the contract the next build session implements against.

## Contract (must preserve)

1. Endpoint: `POST /mcp/dispatch/{path:path}`, header `X-Api-Key` required.
2. Tenant resolution: SHA-256 hash of the API key → tenant context; unknown → `401 {"detail": "Unauthorized: Invalid or missing tenant vector."}`. Tenants must never see each other's target, DB, or MCP stream (zero cross-tenant leakage).
3. Forwarding: `POST {tenant.target_api}/{path}` with the original JSON body and `X-Forwarded-Tenant: <company_id>`; return upstream status with `{"status": "routed", "company": company_id, "upstream_response": <upstream JSON>}`.
4. Upstream connection failure → `502` naming the tenant company.
5. MCP hook: when `tenant.mcp_enabled` is true, update that tenant's AI context after a successful forward.

## Known defects in the seed (fix, in this order)

1. **Secrets in source.** API keys, `db_connection` strings with passwords, and tenant endpoints are hardcoded in `RadialVectorVault.__init__`. Move to env vars / secret store (see [.env.example](.env.example)); rotate any key that was ever real. Hash-only storage of keys must be retained.
2. **Non-JSON upstream crashes.** `proxy_response.json()` raises on non-JSON/empty upstream bodies → unhandled 500. Fall back to text / structured error.
3. **Bad request bodies crash.** `await request.json()` raises on empty/invalid JSON. Return `400` with a clear detail instead.
4. **No health/readiness endpoint.** Add `GET /health` returning `{"status": "ok"}` (no tenant data).
5. **Stub persistence.** DB connect/log in `dynamic_api_router` is commented out; `update_mcp_context` is print + `sleep(0.1)`. Implement or explicitly keep behind a flag, but do not fake success.
6. **Single shared `httpx.AsyncClient` per request** and a flat 10s timeout. Reuse one client (lifespan) with explicit connect/read timeouts; distinguish timeout (`504`) from connect error (`502`) if clean to do.
7. **Dev server settings.** `uvicorn.run(..., reload=True, host="0.0.0.0")` is dev-only; document prod launch separately.
8. **In-memory registry.** `RadialVectorVault` is a dict simulation. Keep the class/lookup interface (`_hash_key`, `get_tenant_context`) so a real radial-vector / DB backing can drop in without changing the router.

## Non-goals for the next session

- No new tenants, no auth schemes beyond `X-Api-Key`, no UI, no deployment/infra changes beyond a documented prod run command.

## Security notes

- Never log raw API keys, `db_connection` strings, or full payloads that may contain PII (real-estate leads). Log `company_id` + path + status only.
- A GitHub token was shared in chat during repo setup and saved to the workspace-root `.env` (git-ignored). Rotate it; never commit `.env` or copy it into this repo.
