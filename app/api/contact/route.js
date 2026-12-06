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

function ownerEmail(d) {
  const { name, email, phone, message } = d;
  const rows = [
    ["Package", d.package || "Not sure yet"],
    ["Name", name],
    ["Email", email],
    ["Phone / WhatsApp", phone || "Not given"],
    ["Business", d.business || "Not given"],
    ["App type", d.appType || "Not given"],
    ["Platforms", d.platforms.join(", ") || "Not given"],
    ["Features", d.features.join(", ") || "Not given"],
    ["Designs", d.designs || "Not sure"],
    ["Timeline", d.timeline || "Not sure"],
    ["Budget", d.budget || "Not given"],
  ];
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;color:#17181B;line-height:1.5">
      <h2 style="margin:0 0 16px">New quote request</h2>
      <table style="border-collapse:collapse">${rows
        .map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#5B5E66">${k}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`)
        .join("")}</table>
      <h3 style="margin:20px 0 8px">Project details</h3>
      <p style="margin:0;white-space:pre-wrap">${escapeHtml(message)}</p>
      <p style="margin:24px 0 0;color:#5B5E66">Reply to this email to answer ${escapeHtml(name)} directly.</p>
    </div>`;
  const text = `New quote request\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject details:\n${message}`;
  return { subject: `Quote request: ${d.package || "Not sure yet"} from ${name}`, html, text };
}

function clientEmail({ name, message, package: pkg }) {
  const first = name.split(/\s+/)[0];
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;color:#17181B;line-height:1.6">
      <p style="margin:0 0 12px">Hi ${escapeHtml(first)},</p>
      <p style="margin:0 0 12px">Thanks for your quote request${pkg && pkg !== "Not sure yet" ? ` for the <strong>${escapeHtml(pkg)}</strong> package` : ""}. I'll reply within a day with questions or a fixed quote.</p>
      <p style="margin:0 0 12px">If it's urgent, message me on WhatsApp: <a href="${siteConfig.whatsapp}">${siteConfig.phone}</a>.</p>
      <p style="margin:0 0 4px;color:#5B5E66">Your project details:</p>
      <blockquote style="margin:0 0 16px;padding:8px 12px;border-left:3px solid #E2E2DE;color:#45484F;white-space:pre-wrap">${escapeHtml(message)}</blockquote>
      <p style="margin:0">Sailesh Shakya<br><span style="color:#5B5E66">Mobile app developer, ${siteConfig.location}</span></p>
    </div>`;
  const text = `Hi ${first},\n\nThanks for your quote request${pkg && pkg !== "Not sure yet" ? ` for the ${pkg} package` : ""}. I'll reply within a day with questions or a fixed quote.\n\nIf it's urgent, message me on WhatsApp: ${siteConfig.phone}\n\nYour project details:\n${message}\n\nSailesh Shakya\nMobile app developer, ${siteConfig.location}`;
  return { subject: "Thanks, I've got your quote request", html, text };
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

  const list = (v) => (Array.isArray(v) ? v.map((x) => clean(x, 60)).filter(Boolean).slice(0, 12) : []);
  const data = {
    name,
    email,
    phone,
    message,
    package: clean(payload.package, 60),
    business: clean(payload.business, 120),
    appType: clean(payload.appType, 60),
    platforms: list(payload.platforms),
    features: list(payload.features),
    designs: clean(payload.designs, 60),
    timeline: clean(payload.timeline, 60),
    budget: clean(payload.budget, 80),
  };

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
