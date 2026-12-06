import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/data/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

async function sendEmail({ apiKey, from, to, replyTo, subject, html, text }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: replyTo, subject, html, text }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Resend ${res.status}: ${detail}`);
  }
  return res.json();
}

function ownerEmail({ name, email, phone, message }) {
  const rows = [
    ["Name", name],
    ["Email", email],
    ["Phone / WhatsApp", phone || "Not given"],
  ];
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;color:#17181B;line-height:1.5">
      <h2 style="margin:0 0 16px">New project enquiry</h2>
      <table style="border-collapse:collapse">${rows
        .map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#5B5E66">${k}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`)
        .join("")}</table>
      <h3 style="margin:20px 0 8px">What the app should do</h3>
      <p style="margin:0;white-space:pre-wrap">${escapeHtml(message)}</p>
      <p style="margin:24px 0 0;color:#5B5E66">Reply to this email to answer ${escapeHtml(name)} directly.</p>
    </div>`;
  const text = `New project enquiry\n\nName: ${name}\nEmail: ${email}\nPhone / WhatsApp: ${phone || "Not given"}\n\nWhat the app should do:\n${message}`;
  return { subject: `New project enquiry from ${name}`, html, text };
}

function clientEmail({ name, message }) {
  const first = name.split(/\s+/)[0];
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;color:#17181B;line-height:1.6">
      <p style="margin:0 0 12px">Hi ${escapeHtml(first)},</p>
      <p style="margin:0 0 12px">Thanks for getting in touch. I've received your message and will reply within a day.</p>
      <p style="margin:0 0 12px">If it's urgent, message me on WhatsApp: <a href="${siteConfig.whatsapp}">${siteConfig.phone}</a>.</p>
      <p style="margin:0 0 4px;color:#5B5E66">Your message:</p>
      <blockquote style="margin:0 0 16px;padding:8px 12px;border-left:3px solid #E2E2DE;color:#45484F;white-space:pre-wrap">${escapeHtml(message)}</blockquote>
      <p style="margin:0">Sailesh Shakya<br><span style="color:#5B5E66">Mobile app developer, ${siteConfig.location}</span></p>
    </div>`;
  const text = `Hi ${first},\n\nThanks for getting in touch. I've received your message and will reply within a day.\n\nIf it's urgent, message me on WhatsApp: ${siteConfig.phone}\n\nYour message:\n${message}\n\nSailesh Shakya\nMobile app developer, ${siteConfig.location}`;
  return { subject: "Thanks, I've got your message", html, text };
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields.
  if (clean(payload.company, 200)) {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 200);
  const phone = clean(payload.phone, 60);
  const message = clean(payload.message, 4000);

  if (!name || !message || !EMAIL_RE.test(email)) {
    return NextResponse.json({ success: false, message: "Missing or invalid fields." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const ownerTo = process.env.CONTACT_TO_EMAIL || siteConfig.email;

  if (!apiKey || !from) {
    console.error("Contact form: RESEND_API_KEY or RESEND_FROM_EMAIL is not set");
    return NextResponse.json({ success: false, message: "Contact form is not configured." }, { status: 503 });
  }

  const data = { name, email, phone, message };

  try {
    // Your notification is the one that matters; send it first.
    await sendEmail({ apiKey, from, to: ownerTo, replyTo: email, ...ownerEmail(data) });
  } catch (error) {
    console.error("Contact form: owner email failed:", error?.message);
    return NextResponse.json({ success: false, message: "Message sending failed." }, { status: 502 });
  }

  try {
    await sendEmail({ apiKey, from, to: email, replyTo: ownerTo, ...clientEmail(data) });
  } catch (error) {
    // Enquiry already reached you; don't fail the form over the confirmation.
    console.error("Contact form: client confirmation failed:", error?.message);
  }

  return NextResponse.json({ success: true, message: "Message sent." }, { status: 200 });
}
