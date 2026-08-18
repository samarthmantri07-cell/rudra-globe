from fastapi import FastAPI, APIRouter, HTTPException, BackgroundTasks
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import re
import ipaddress
import logging
import httpx
from html import escape
from html.parser import HTMLParser
from urllib.parse import urlparse
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import Optional, List
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# ---------------- Email (Emergent managed) ----------------
EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ["EMERGENT_EMAIL_KEY"]
EMAIL_FROM_NAME = os.environ["EMAIL_FROM_NAME"]
EMAIL_OWNER = os.environ["EMAIL_OWNER"]
EMAIL_REPLY_TO = os.environ.get("EMAIL_REPLY_TO")

_SHORTENERS = ("bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "goo.gl", "rebrand.ly")
_CRED_ASK = ("reply with your password", "reply with the code", "send your password", "cvv",
             "send us your password", "enter your password below", "confirm your card number",
             "your full card number", "seed phrase", "recovery phrase", "verify your card",
             "social security number", "confirm your bank details")
_HOSTISH = re.compile(r"\b(?:https?://)?((?:[a-z0-9-]+\.)+[a-z]{2,})", re.I)


def _host_ok(host: str) -> bool:
    if not host or "xn--" in host:
        return False
    try:
        ipaddress.ip_address(host)
        return False
    except ValueError:
        pass
    return not any(host == s or host.endswith("." + s) for s in _SHORTENERS)


def _same_site(shown: str, real: str) -> bool:
    return shown == real or real.endswith("." + shown) or shown.endswith("." + real)


class _EmailScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags, self.urls, self.anchors = set(), [], []
        self._href, self._text = None, []

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag.lower())
        self.urls += [v for k, v in attrs if k.lower() in ("href", "src") and v]
        if tag.lower() == "a":
            self._href = dict((k.lower(), v) for k, v in attrs).get("href")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._href is not None:
            self.anchors.append((self._href, "".join(self._text)))
            self._href, self._text = None, []


def _assert_safe_email(subject: str, html: str) -> None:
    scan = _EmailScan()
    scan.feed(html)
    if scan.tags & {"form", "input", "textarea", "select"}:
        raise ValueError("No forms or input fields in email (G2)")
    body = f"{subject}\n{html}".lower()
    for p in _CRED_ASK:
        if p in body:
            raise ValueError(f"Email asks the recipient for credentials: {p!r} (G2)")
    for url in scan.urls:
        low = url.strip().lower()
        if low.startswith(("mailto:", "tel:", "cid:", "#")):
            continue
        if not low.startswith("https://"):
            raise ValueError(f"Email links/assets must be absolute https: {url!r} (G3)")
        host = urlparse(low).hostname or ""
        if not _host_ok(host) or urlparse(low).username is not None:
            raise ValueError(f"Shortened, numeric-host or credential-bearing URL: {url!r} (G3)")
    for href, text in scan.anchors:
        real = urlparse(href.strip().lower()).hostname or ""
        if not real:
            continue
        for m in _HOSTISH.finditer(text):
            if not _same_site(m.group(1).lower(), real):
                raise ValueError(f"Anchor text {m.group(1)!r} != real link host {real!r} (G3)")


async def send_email(*, to: str, subject: str, html: str) -> Optional[str]:
    _assert_safe_email(subject, html)
    payload = {"to": [to], "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    if EMAIL_REPLY_TO:
        payload["contact_email"] = EMAIL_REPLY_TO
    try:
        async with httpx.AsyncClient(timeout=30) as c:
            resp = await c.post(f"{EMAIL_BASE_URL}/api/v1/email/send",
                                headers={"X-Email-Key": EMAIL_KEY}, json=payload)
        resp.raise_for_status()
        return resp.json().get("id")
    except Exception as e:
        logger.error(f"Email send error: {str(e)}")
        return None


# ---------------- Models ----------------
class QuoteRequestCreate(BaseModel):
    fullName: str
    companyName: Optional[str] = ""
    email: EmailStr
    phone: str
    service: str
    origin: Optional[str] = ""
    destination: Optional[str] = ""
    shipmentType: Optional[str] = ""
    cargoType: Optional[str] = ""
    weight: Optional[str] = ""
    volume: Optional[str] = ""
    message: Optional[str] = ""


class ContactCreate(BaseModel):
    name: str
    company: Optional[str] = ""
    email: EmailStr
    phone: Optional[str] = ""
    service: Optional[str] = ""
    message: str


class Enquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    kind: str
    status: str = "NEW"
    createdAt: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    data: dict


def _row(label, value):
    if not value:
        return ""
    return (f'<tr><td style="padding:6px 16px;color:#4A5568;font-size:13px;'
            f'width:180px;vertical-align:top">{escape(str(label))}</td>'
            f'<td style="padding:6px 16px;color:#050B14;font-size:14px">{escape(str(value))}</td></tr>')


def _wrap(title, inner):
    return (f'<table role="presentation" width="100%" style="background:#F7F6F2;padding:32px 0">'
            f'<tr><td align="center"><table role="presentation" width="600" '
            f'style="background:#FFFFFF;border-radius:14px;overflow:hidden;font-family:Arial,Helvetica,sans-serif">'
            f'<tr><td style="background:#0B1B3D;padding:28px 32px">'
            f'<div style="color:#FFFFFF;font-size:20px;letter-spacing:2px;font-weight:700">RUDRA GLOBE</div>'
            f'<div style="color:#8DB5E5;font-size:12px;letter-spacing:3px;margin-top:4px">UNIVERSAL TRADE PARTNER</div>'
            f'</td></tr>'
            f'<tr><td style="padding:28px 32px"><h2 style="color:#050B14;font-size:18px;margin:0 0 16px">{escape(title)}</h2>{inner}</td></tr>'
            f'<tr><td style="padding:20px 32px;background:#F7F6F2;color:#4A5568;font-size:12px">'
            f'Sent by Rudra Globe — Export &amp; Import Services. Pune &amp; Latur, Maharashtra, India. '
            f'We never ask for your password or payment details by email.</td></tr>'
            f'</table></td></tr></table>')


@api_router.get("/")
async def root():
    return {"message": "Rudra Globe API"}


@api_router.post("/quote")
async def create_quote(payload: QuoteRequestCreate, background_tasks: BackgroundTasks):
    enquiry = Enquiry(kind="quote", data=payload.model_dump())
    await db.enquiries.insert_one(enquiry.model_dump())
    d = payload.model_dump()
    rows = "".join([
        _row("Name", d["fullName"]), _row("Company", d["companyName"]), _row("Email", d["email"]),
        _row("Phone", d["phone"]), _row("Service", d["service"]), _row("Origin", d["origin"]),
        _row("Destination", d["destination"]), _row("Shipment Type", d["shipmentType"]),
        _row("Cargo Type", d["cargoType"]), _row("Weight", d["weight"]), _row("Volume", d["volume"]),
        _row("Requirements", d["message"]),
    ])
    owner_html = _wrap("New Quote Request", f'<table role="presentation" width="100%">{rows}</table>')
    background_tasks.add_task(send_email, to=EMAIL_OWNER, subject="New Rudra Globe Quote Request", html=owner_html)
    cust_html = _wrap("We received your enquiry",
                      f'<p style="color:#050B14;font-size:15px;line-height:1.6">Dear {escape(d["fullName"])},</p>'
                      f'<p style="color:#4A5568;font-size:14px;line-height:1.7">Thank you for reaching out to Rudra Globe. '
                      f'We have received your request regarding <strong>{escape(d["service"])}</strong> and our team will '
                      f'get back to you shortly to discuss your requirement.</p>'
                      f'<p style="color:#4A5568;font-size:14px;line-height:1.7">Warm regards,<br/>The Rudra Globe Team</p>')
    background_tasks.add_task(send_email, to=d["email"], subject="We received your Rudra Globe enquiry", html=cust_html)
    return {"status": "success", "id": enquiry.id}


@api_router.post("/contact")
async def create_contact(payload: ContactCreate, background_tasks: BackgroundTasks):
    enquiry = Enquiry(kind="contact", data=payload.model_dump())
    await db.enquiries.insert_one(enquiry.model_dump())
    d = payload.model_dump()
    rows = "".join([
        _row("Name", d["name"]), _row("Company", d["company"]), _row("Email", d["email"]),
        _row("Phone", d["phone"]), _row("Service", d["service"]), _row("Message", d["message"]),
    ])
    owner_html = _wrap("New Contact Message", f'<table role="presentation" width="100%">{rows}</table>')
    background_tasks.add_task(send_email, to=EMAIL_OWNER, subject="New Rudra Globe Contact Message", html=owner_html)
    cust_html = _wrap("We received your message",
                      f'<p style="color:#050B14;font-size:15px;line-height:1.6">Dear {escape(d["name"])},</p>'
                      f'<p style="color:#4A5568;font-size:14px;line-height:1.7">Thank you for contacting Rudra Globe. '
                      f'Your message has been received and we will respond shortly.</p>'
                      f'<p style="color:#4A5568;font-size:14px;line-height:1.7">Warm regards,<br/>The Rudra Globe Team</p>')
    background_tasks.add_task(send_email, to=d["email"], subject="We received your Rudra Globe enquiry", html=cust_html)
    return {"status": "success", "id": enquiry.id}


app.include_router(api_router)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
