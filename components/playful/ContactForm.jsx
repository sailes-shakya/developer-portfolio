"use client";

import { useState } from "react";

const field =
  "w-full rounded-[14px] border border-[#3A3C42] bg-[#202227] px-4 py-3.5 text-[17px] text-white placeholder:text-[#8B8E96] focus:border-white focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const payload = {
      name: form.get("name")?.toString().trim(),
      contact: form.get("contact")?.toString().trim(),
      message: form.get("message")?.toString().trim(),
    };

    if (!payload.name || !payload.contact || !payload.message) {
      setError("Fill in your name, a phone or email, and what the app should do.");
      return;
    }

    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!data.success) throw new Error("failed");
      setStatus("sent");
      formEl.reset();
    } catch {
      setStatus("idle");
      setError("Your message didn't send. Please message me on WhatsApp instead.");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="rounded-2xl bg-[#202227] p-6 text-left text-lg text-white">
        Message sent. I&apos;ll reply within a day.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex w-full max-w-[520px] flex-col gap-4 text-left">
      <label className="flex flex-col gap-2 text-[15px] font-semibold text-white">
        Your name
        <input name="name" type="text" autoComplete="name" required className={field} />
      </label>
      <label className="flex flex-col gap-2 text-[15px] font-semibold text-white">
        Phone, WhatsApp or email
        <input name="contact" type="text" autoComplete="tel" required className={field} />
      </label>
      <label className="flex flex-col gap-2 text-[15px] font-semibold text-white">
        What should the app do?
        <textarea name="message" rows={4} required className={`${field} resize-y`} />
      </label>
      {error && (
        <p role="alert" className="text-[15px] text-[#FFB4B4]">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="self-start rounded-[14px] bg-white px-7 py-4 text-[17px] font-semibold text-ink hover:bg-[#E8E8E4] disabled:opacity-70"
      >
        {status === "sending" ? "Sending…" : "Send my request"}
      </button>
    </form>
  );
}
