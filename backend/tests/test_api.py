"""
Smoke tests for the FastAPI backend.
Run: cd backend && .venv/Scripts/pytest tests/ -v
"""
import pytest
from httpx import AsyncClient, ASGITransport
from app.main import app


@pytest.mark.asyncio
async def test_health():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        r = await client.get("/health")
    assert r.status_code == 200
    assert r.json() == {"status": "ok"}


@pytest.mark.asyncio
async def test_protected_without_token():
    """Every protected endpoint must return 422 or 401 when no token is supplied."""
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        r = await client.get("/api/profile")
    assert r.status_code in (401, 422)


@pytest.mark.asyncio
async def test_protected_with_bad_token():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        r = await client.get("/api/profile", headers={"Authorization": "Bearer invalid_token"})
    assert r.status_code == 401
