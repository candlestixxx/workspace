"""Baseline tests for the seed gateway in main.py.

These pin current behaviour so the next build session can refactor safely.
Upstream forwarding is mocked; no network or real tenant endpoint is touched.
"""
from unittest.mock import AsyncMock, MagicMock, patch

import httpx
import pytest
from fastapi.testclient import TestClient

from main import app, vault

client = TestClient(app, raise_server_exceptions=False)

UB_KEY = "ub_live_key_9901"
EXCEL_KEY = "excel_legacy_key_7742"


def test_vault_hash_is_deterministic_sha256():
    assert vault._hash_key(UB_KEY) == vault._hash_key(UB_KEY)
    assert len(vault._hash_key(UB_KEY)) == 64
    assert vault._hash_key(UB_KEY) != vault._hash_key(EXCEL_KEY)


def test_vault_resolves_known_tenants_without_cross_leakage():
    ub = vault.get_tenant_context(UB_KEY)
    excel = vault.get_tenant_context(EXCEL_KEY)
    assert ub["company_id"] == "united_beats"
    assert excel["company_id"] == "excel_legacy_realty"
    assert ub["target_api"] != excel["target_api"]


def test_vault_rejects_unknown_key():
    from fastapi import HTTPException

    with pytest.raises(HTTPException) as exc:
        vault.get_tenant_context("not-a-real-key")
    assert exc.value.status_code == 401


def test_dispatch_without_api_key_is_rejected():
    r = client.post("/mcp/dispatch/leads", json={"a": 1})
    assert r.status_code == 422  # missing required X-Api-Key header


def test_dispatch_with_bad_api_key_is_401():
    r = client.post("/mcp/dispatch/leads", json={"a": 1}, headers={"X-Api-Key": "wrong"})
    assert r.status_code == 401


def _mock_upstream(status=200, body=None):
    resp = MagicMock()
    resp.status_code = status
    resp.json = MagicMock(return_value=body if body is not None else {"ok": True})
    mock_client = MagicMock()
    mock_client.post = AsyncMock(return_value=resp)
    ctx = MagicMock()
    ctx.__aenter__ = AsyncMock(return_value=mock_client)
    ctx.__aexit__ = AsyncMock(return_value=False)
    return ctx, mock_client


def test_dispatch_routes_to_correct_tenant_upstream():
    ctx, mock_client = _mock_upstream()
    with patch("main.httpx.AsyncClient", return_value=ctx):
        r = client.post(
            "/mcp/dispatch/leads/new",
            json={"name": " Ada "},
            headers={"X-Api-Key": UB_KEY},
        )
    assert r.status_code == 200
    data = r.json()
    assert data["status"] == "routed"
    assert data["company"] == "united_beats"
    assert data["upstream_response"] == {"ok": True}
    called_url = mock_client.post.call_args.args[0]
    assert called_url == "https://internal.unitedbeats.local/api/v1/leads/new"
    assert mock_client.post.call_args.kwargs["headers"]["X-Forwarded-Tenant"] == "united_beats"


def test_dispatch_upstream_unreachable_is_502():
    ctx = MagicMock()
    failing = MagicMock()
    failing.post = AsyncMock(side_effect=httpx.ConnectError("down", request=MagicMock()))
    ctx.__aenter__ = AsyncMock(return_value=failing)
    ctx.__aexit__ = AsyncMock(return_value=False)
    with patch("main.httpx.AsyncClient", return_value=ctx):
        r = client.post(
            "/mcp/dispatch/leads",
            json={"a": 1},
            headers={"X-Api-Key": EXCEL_KEY},
        )
    assert r.status_code == 502
    assert "excel_legacy_realty" in r.json()["detail"]
