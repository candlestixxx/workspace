# VR1 Build TODO (in order)

Seed: v0.1.0 gateway in [main.py](main.py). Contract and defect details: [SPEC.md](SPEC.md).

- [ ] 1. Move tenant registry out of source into env-based config; keep hash-only key storage and the `RadialVectorVault` lookup interface. Update [.env.example](.env.example).
- [ ] 2. Handle non-JSON / empty upstream responses without a 500.
- [ ] 3. Return `400` for empty/invalid JSON request bodies instead of crashing.
- [ ] 4. Add `GET /health` → `{"status": "ok"}`.
- [ ] 5. Reuse one `httpx.AsyncClient` via app lifespan; explicit timeouts; `504` on timeout vs `502` on connect error.
- [ ] 6. Replace or flag-gate the MCP stub (`update_mcp_context`) and the commented-out DB logging; never fake success.
- [ ] 7. Document production run command (no `--reload`) in README.
- [ ] 8. Add/extend tests for items 1–5; keep all seed tests passing.

Human-only follow-ups:
- [ ] Rotate the GitHub token shared in chat during setup (stored in workspace-root `.env`, git-ignored).
- [ ] Rotate any tenant API keys / DB passwords that were ever real in the seed registry.
