import axios from "axios";
import { NextResponse } from "next/server";

const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 });
  }

  const name = clean(payload.name, 120);
  const contact = clean(payload.contact || payload.email, 200);
  const message = clean(payload.message, 4000);

  if (!name || !contact || !message) {
    return NextResponse.json({ success: false, message: "Missing fields." }, { status: 400 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return NextResponse.json({ success: false, message: "Contact form is not configured." }, { status: 503 });
  }

  try {
    const res = await axios.post(`https://api.telegram.org/bot${token}/sendMessage`, {
      chat_id: chatId,
      text: `New project enquiry from ${name}\n\nContact: ${contact}\n\nWhat the app should do:\n${message}`,
    });

    if (res.data?.ok) {
      return NextResponse.json({ success: true, message: "Message sent." }, { status: 200 });
    }
    return NextResponse.json({ success: false, message: "Message sending failed." }, { status: 502 });
  } catch (error) {
    console.error("Contact form error:", error?.response?.data || error?.message);
    return NextResponse.json({ success: false, message: "Message sending failed." }, { status: 500 });
  }
}
