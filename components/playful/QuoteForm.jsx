"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { plans } from "@/lib/data/site";

const field =
  "w-full rounded-[14px] border border-[#3A3C42] bg-[#202227] px-4 py-3.5 text-[17px] text-white placeholder:text-[#8B8E96] focus:border-white focus:outline-none";
const label = "flex flex-col gap-2 text-[15px] font-semibold text-white";
const optional = <span className="font-normal text-[#B4B6BC]">(optional)</span>;

const APP_TYPES = [
  "Ordering or e-commerce",
  "Booking or appointments",
  "SaaS or logistics",
  "Education or training",
  "Payments or marketplace",
  "Internal tool for staff",
  "Something else",
];
const PLATFORMS = ["iPhone", "Android", "Admin web panel"];
const FEATURES = [
  "User sign-up and login",
  "Online payments",
  "Push notifications",
  "Maps or location",
  "Chat or messaging",
  "Works offline",
  "Reports and analytics",
];
const DESIGNS = ["No, I need design too", "Rough sketches or examples", "Yes, designs are ready"];
const TIMELINES = ["As soon as possible", "1 to 3 months", "3 to 6 months", "Flexible"];

function Chips({ name, options, defaults = [] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <label key={o} className="cursor-pointer">
          <input type="checkbox" name={name} value={o} defaultChecked={defaults.includes(o)} className="peer sr-only" />
          <span className="inline-block rounded-full border border-[#3A3C42] px-3.5 py-2 text-[15px] font-medium text-[#D4D5D9] peer-checked:border-white peer-checked:bg-white peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-[#2D5BE3]">
            {o}
          </span>
        </label>
      ))}
    </div>
  );
}

export default function QuoteForm() {
  const params = useSearchParams();
  const fromUrl = params.get("package");
  const [pkg, setPkg] = useState("Not sure yet");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const match = plans.find((p) => p.slug === fromUrl);
    if (match) setPkg(match.title);
  }, [fromUrl]);

  async function onSubmit(e) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const get = (k) => form.get(k)?.toString().trim() || "";
    const payload = {
      package: pkg,
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      business: get("business"),
      appType: get("appType"),
      platforms: form.getAll("platforms"),
      features: form.getAll("features"),
      designs: get("designs"),
      timeline: get("timeline"),
      budget: get("budget"),
      message: get("message"),
      company: get("company"),
    };

    if (!payload.name || !payload.message) {
      setError("Fill in your name and tell me about the project.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setError("Enter a valid email so I can send your quote.");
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
      setError("Your request didn't send. Please message me on WhatsApp instead.");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="w-full max-w-[640px] rounded-2xl bg-[#202227] p-6 text-left text-lg text-white">
        Quote request sent. Check your inbox for a confirmation. I&apos;ll reply with questions or a quote within a day.
      </p>
    );
  }

  return (
    <form id="quote" onSubmit={onSubmit} noValidate className="relative flex w-full max-w-[640px] flex-col gap-6 text-left">
      <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
        <legend className="mb-3 text-[15px] font-semibold text-white">Package</legend>
        <div className="flex flex-wrap gap-2">
          {[...plans.map((p) => p.title), "Not sure yet"].map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="package" value={t} checked={pkg === t} onChange={() => setPkg(t)} className="peer sr-only" />
              <span className="inline-block rounded-full border border-[#3A3C42] px-4 py-2.5 text-[15px] font-semibold text-[#D4D5D9] peer-checked:border-[#FFE27A] peer-checked:bg-[#FFE27A] peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-[#2D5BE3]">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className={label}>
          Your name
          <input name="name" type="text" autoComplete="name" required className={field} />
        </label>
        <label className={label}>
          Email
          <input name="email" type="email" autoComplete="email" required className={field} />
        </label>
        <label className={label}>
          <span>Phone or WhatsApp {optional}</span>
          <input name="phone" type="tel" autoComplete="tel" className={field} />
        </label>
        <label className={label}>
          <span>Business name {optional}</span>
          <input name="business" type="text" autoComplete="organization" className={field} />
        </label>
      </div>

      <label className={label}>
        What kind of app?
        <select name="appType" defaultValue="" className={field}>
          <option value="" disabled>
            Choose one
          </option>
          {APP_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>

      <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
        <legend className="mb-3 text-[15px] font-semibold text-white">Where should it run?</legend>
        <Chips name="platforms" options={PLATFORMS} defaults={["iPhone", "Android"]} />
      </fieldset>

      <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
        <legend className="mb-3 text-[15px] font-semibold text-white">Features you need {optional}</legend>
        <Chips name="features" options={FEATURES} />
      </fieldset>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className={label}>
          Do you have designs?
          <select name="designs" defaultValue="" className={field}>
            <option value="">Not sure</option>
            {DESIGNS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          When do you need it?
          <select name="timeline" defaultValue="" className={field}>
            <option value="">Not sure</option>
            {TIMELINES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>

      <label className={label}>
        <span>Budget {optional}</span>
        <input name="budget" type="text" placeholder="e.g. NPR 5 lakh or USD 4,000" className={field} />
      </label>

      <label className={label}>
        Tell me about the project
        <textarea
          name="message"
          rows={5}
          required
          placeholder="What problem should the app solve, and who will use it?"
          className={`${field} resize-y`}
        />
      </label>

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {error && (
        <p role="alert" className="m-0 text-[15px] text-[#FFB4B4]">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="self-start rounded-[14px] bg-white px-7 py-4 text-[17px] font-semibold text-ink hover:bg-[#E8E8E4] disabled:opacity-70"
      >
        {status === "sending" ? "Sending…" : "Send project details"}
      </button>
    </form>
  );
}
