"""Backend tests for Rudra Globe endpoints /api/quote and /api/contact."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL") or open("/app/frontend/.env").read().split("REACT_APP_BACKEND_URL=")[1].splitlines()[0].strip()
API = BASE_URL.rstrip("/") + "/api"


@pytest.fixture(scope="module")
def s():
    sess = requests.Session()
    sess.headers.update({"Content-Type": "application/json"})
    return sess


def test_root(s):
    r = s.get(f"{API}/")
    assert r.status_code == 200
    assert "message" in r.json()


def test_quote_success(s):
    payload = {
        "fullName": "TEST Sanket",
        "companyName": "TEST Co",
        "email": "delivered@resend.dev",
        "phone": "+919404713150",
        "service": "Freight Forwarding",
        "origin": "Pune",
        "destination": "Dubai",
        "shipmentType": "FCL",
        "cargoType": "General",
        "weight": "1000kg",
        "volume": "2CBM",
        "message": "TEST quote please"
    }
    r = s.post(f"{API}/quote", json=payload, timeout=60)
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["status"] == "success"
    assert isinstance(body["id"], str) and len(body["id"]) > 0


def test_quote_missing_email(s):
    payload = {
        "fullName": "TEST NoEmail",
        "phone": "+911234567890",
        "service": "Customs"
    }
    r = s.post(f"{API}/quote", json=payload)
    assert r.status_code == 422


def test_contact_success(s):
    payload = {
        "name": "TEST Contact",
        "company": "TEST Co",
        "email": "delivered@resend.dev",
        "phone": "+911234567890",
        "service": "Consultancy",
        "message": "TEST contact message"
    }
    r = s.post(f"{API}/contact", json=payload, timeout=60)
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["status"] == "success"
    assert isinstance(body["id"], str) and len(body["id"]) > 0


def test_contact_invalid_email(s):
    payload = {
        "name": "TEST",
        "email": "not-an-email",
        "message": "hi"
    }
    r = s.post(f"{API}/contact", json=payload)
    assert r.status_code == 422
