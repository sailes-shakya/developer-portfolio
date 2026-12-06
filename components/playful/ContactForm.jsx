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
      email: form.get("email")?.toString().trim(),
      phone: form.get("phone")?.toString().trim(),
      message: form.get("message")?.toString().trim(),
      company: form.get("company")?.toString() || "",
    };

    if (!payload.name || !payload.message) {
      setError("Fill in your name and what the app should do.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email || "")) {
      setError("Enter a valid email so I can send you a confirmation.");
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
        Message sent. Check your inbox for a confirmation. I&apos;ll reply within a day.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative flex w-full max-w-[520px] flex-col gap-4 text-left">
      <label className="flex flex-col gap-2 text-[15px] font-semibold text-white">
        Your name
        <input name="name" type="text" autoComplete="name" required className={field} />
      </label>
      <label className="flex flex-col gap-2 text-[15px] font-semibold text-white">
        Email
        <input name="email" type="email" autoComplete="email" required className={field} />
      </label>
      <label className="flex flex-col gap-2 text-[15px] font-semibold text-white">
        Phone or WhatsApp <span className="font-normal text-[#B4B6BC]">(optional)</span>
        <input name="phone" type="tel" autoComplete="tel" className={field} />
      </label>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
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
