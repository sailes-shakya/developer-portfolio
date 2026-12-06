"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { plans, siteConfig } from "@/lib/data/site";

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
const PACKAGES = [...plans.map((p) => p.title), "Not sure yet"];

const STEPS = ["Package", "Your app", "Details", "Contact"];

const input =
  "w-full rounded-[14px] border border-line bg-white px-4 py-3.5 text-[17px] text-ink placeholder:text-[#8B8E96] focus:border-ink focus:outline-none";
const fieldLabel = "flex flex-col gap-2 text-[15px] font-semibold text-ink";
const optional = <span className="font-normal text-muted-ink">(optional)</span>;

function Choice({ type = "radio", name, value, checked, onChange, children, wide }) {
  return (
    <label className={`cursor-pointer ${wide ? "block" : "inline-block"}`}>
      <input type={type} name={name} value={value} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={`block rounded-2xl border bg-white px-4 py-3 text-[16px] font-medium text-ink peer-checked:border-select peer-checked:bg-[#EEF2FE] peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-select ${
          checked ? "border-select" : "border-line hover:border-[#C9CCD2]"
        }`}
      >
        {children}
      </span>
    </label>
  );
}

function Question({ title, hint, children }) {
  return (
    <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
      <legend className="mb-3 text-[19px] font-semibold">
        {title} {hint}
      </legend>
      {children}
    </fieldset>
  );
}

export default function QuoteWizard() {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle");
  const headingRef = useRef(null);
  const [d, setD] = useState({
    package: "Not sure yet",
    appType: "",
    platforms: ["iPhone", "Android"],
    features: [],
    designs: "",
    timeline: "",
    budget: "",
    message: "",
    name: "",
    email: "",
    phone: "",
    business: "",
    company: "",
  });

  useEffect(() => {
    const match = plans.find((p) => p.slug === params.get("package"));
    if (match) setD((v) => ({ ...v, package: match.title }));
  }, [params]);

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  const set = (k) => (e) => setD((v) => ({ ...v, [k]: e.target.value }));
  const toggle = (k, val) => setD((v) => ({ ...v, [k]: v[k].includes(val) ? v[k].filter((x) => x !== val) : [...v[k], val] }));

  function validate(s) {
    if (s === 1 && !d.appType) return "Choose the kind of app.";
    if (s === 1 && d.platforms.length === 0) return "Choose at least one place the app should run.";
    if (s === 2 && d.message.trim().length < 10) return "Tell me a little more about the project.";
    if (s === 3 && !d.name.trim()) return "Enter your name.";
    if (s === 3 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) return "Enter a valid email so I can send your quote.";
    return "";
  }

  function next() {
    const msg = validate(step);
    setError(msg);
    if (!msg) setStep((s) => s + 1);
  }

  async function submit(e) {
    e.preventDefault();
    const msg = validate(3);
    setError(msg);
    if (msg) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(d),
      });
      const data = await res.json();
      if (!data.success) throw new Error("failed");
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError("Your request didn't send. Please message me on WhatsApp instead.");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-[24px] border border-line bg-white p-8">
        <p className="m-0 font-hand text-[30px] text-select">got it!</p>
        <h2 className="m-0 text-[32px] font-extrabold tracking-[-0.03em]">Your project details are sent.</h2>
        <p className="m-0 text-[17px] leading-relaxed text-body-ink">
          Check your inbox for a confirmation. I&apos;ll reply within a day with questions or a fixed price.
        </p>
        <Link href="/" className="rounded-[14px] bg-ink px-6 py-3.5 font-semibold text-white no-underline">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="relative flex flex-col gap-8">
      <ol aria-label="Progress" className="m-0 grid list-none grid-cols-4 gap-2 p-0">
        {STEPS.map((s, i) => (
          <li key={s} className="flex flex-col gap-2" aria-current={i === step ? "step" : undefined}>
            <span className={`h-1.5 rounded-full ${i <= step ? "bg-select" : "bg-line"}`} />
            <span className={`text-[13px] font-semibold ${i === step ? "text-ink" : "text-muted-ink"}`}>{s}</span>
          </li>
        ))}
      </ol>

      <h2 ref={headingRef} tabIndex={-1} className="m-0 text-[30px] font-extrabold tracking-[-0.03em] outline-none md:text-[36px]">
        {["Which package fits best?", "What are we building?", "Tell me about the project", "Where should I send the quote?"][step]}
      </h2>

      {step === 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PACKAGES.map((t) => {
            const plan = plans.find((p) => p.title === t);
            return (
              <Choice key={t} name="package" value={t} checked={d.package === t} onChange={set("package")} wide>
                <span className="block text-[18px] font-bold">{t}</span>
                <span className="mt-1 block text-[15px] font-normal text-body-ink">{plan ? plan.text : "I'll help you pick after we talk."}</span>
              </Choice>
            );
          })}
        </div>
      )}

      {step === 1 && (
        <>
          <Question title="What kind of app?">
            <div className="flex flex-wrap gap-2">
              {APP_TYPES.map((t) => (
                <Choice key={t} name="appType" value={t} checked={d.appType === t} onChange={set("appType")}>
                  {t}
                </Choice>
              ))}
            </div>
          </Question>
          <Question title="Where should it run?">
            <div className="flex flex-wrap gap-2">
              {PLATFORMS.map((t) => (
                <Choice key={t} type="checkbox" name="platforms" value={t} checked={d.platforms.includes(t)} onChange={() => toggle("platforms", t)}>
                  {t}
                </Choice>
              ))}
            </div>
          </Question>
          <Question title="Features you need" hint={optional}>
            <div className="flex flex-wrap gap-2">
              {FEATURES.map((t) => (
                <Choice key={t} type="checkbox" name="features" value={t} checked={d.features.includes(t)} onChange={() => toggle("features", t)}>
                  {t}
                </Choice>
              ))}
            </div>
          </Question>
        </>
      )}

      {step === 2 && (
        <>
          <label className={fieldLabel}>
            What should the app do, and who will use it?
            <textarea
              value={d.message}
              onChange={set("message")}
              rows={6}
              placeholder="e.g. Customers book a futsal court, pay online and get a reminder. Staff see bookings for the day."
              className={`${input} resize-y`}
            />
          </label>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className={fieldLabel}>
              Do you have designs?
              <select value={d.designs} onChange={set("designs")} className={input}>
                <option value="">Not sure</option>
                {DESIGNS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className={fieldLabel}>
              When do you need it?
              <select value={d.timeline} onChange={set("timeline")} className={input}>
                <option value="">Not sure</option>
                {TIMELINES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
          </div>
          <label className={fieldLabel}>
            <span>Budget {optional}</span>
            <input value={d.budget} onChange={set("budget")} type="text" placeholder="e.g. NPR 5 lakh or USD 4,000" className={input} />
          </label>
        </>
      )}

      {step === 3 && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className={fieldLabel}>
              Your name
              <input value={d.name} onChange={set("name")} type="text" autoComplete="name" className={input} />
            </label>
            <label className={fieldLabel}>
              Email
              <input value={d.email} onChange={set("email")} type="email" autoComplete="email" className={input} />
            </label>
            <label className={fieldLabel}>
              <span>Phone or WhatsApp {optional}</span>
              <input value={d.phone} onChange={set("phone")} type="tel" autoComplete="tel" className={input} />
            </label>
            <label className={fieldLabel}>
              <span>Business name {optional}</span>
              <input value={d.business} onChange={set("business")} type="text" autoComplete="organization" className={input} />
            </label>
          </div>
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Company
              <input value={d.company} onChange={set("company")} type="text" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5 text-[15px] leading-relaxed text-body-ink">
            <strong className="text-ink">{d.package}</strong>
            {d.appType && <>, {d.appType}</>}, {d.platforms.join(", ")}
            {d.features.length > 0 && <>, {d.features.length} {d.features.length === 1 ? "feature" : "features"}</>}
            {d.timeline && <>, {d.timeline}</>}
          </div>
        </>
      )}

      {error && (
        <p role="alert" className="m-0 text-[15px] font-medium text-[#C2261D]">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {step > 0 && (
          <button type="button" onClick={() => { setError(""); setStep((s) => s - 1); }} className="rounded-[14px] border-[1.5px] border-line bg-white px-6 py-3.5 text-[17px] font-semibold text-ink hover:border-ink">
            Back
          </button>
        )}
        {step < 3 ? (
          <button key="next" type="button" onClick={next} className="rounded-[14px] bg-ink px-7 py-3.5 text-[17px] font-semibold text-white hover:bg-black">
            Next
          </button>
        ) : (
          <button key="submit" type="submit" disabled={status === "sending"} className="rounded-[14px] bg-ink px-7 py-3.5 text-[17px] font-semibold text-white hover:bg-black disabled:opacity-70">
            {status === "sending" ? "Sending…" : "Send project details"}
          </button>
        )}
        <span className="text-[15px] text-muted-ink">
          or{" "}
          <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink">
            WhatsApp me
          </a>
        </span>
      </div>
    </form>
  );
}
