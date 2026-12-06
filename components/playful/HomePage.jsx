import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import QuoteForm from "./QuoteForm";
import {
  siteConfig,
  featuredWork,
  industries,
  processSteps,
  plans,
  faqs,
  experiences,
} from "@/lib/data/site";

const H2 = ({ children, id }) => (
  <h2 id={id} className="m-0 text-[40px] font-extrabold leading-[1.02] tracking-[-0.04em] md:text-[56px]">
    {children}
  </h2>
);

const Note = ({ children, className = "" }) => (
  <p className={`m-0 font-hand text-[26px] text-muted-ink md:text-[28px] ${className}`}>{children}</p>
);

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z" />
    </svg>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto flex max-w-[1240px] flex-col items-center gap-7 px-5 pb-24 pt-12 text-center md:px-10 md:pt-16">
      <p className="m-0 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm font-medium">
        <span className="h-2 w-2 rounded-full bg-[#23A35A]" aria-hidden="true" />
        {siteConfig.availability}
      </p>

      <div className="flex flex-col items-center">
        <Note className="-mb-1 -rotate-[4deg]">hi, my name is</Note>
        <div className="relative border-[1.5px] border-select px-4 py-1">
          {["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-left-[5px] -bottom-[5px]", "-right-[5px] -bottom-[5px]"].map((p) => (
            <span key={p} aria-hidden="true" className={`absolute h-2 w-2 border-[1.5px] border-select bg-white ${p}`} />
          ))}
          <p className="m-0 text-[clamp(64px,13vw,160px)] font-extrabold leading-none tracking-[-0.05em]">Sailesh</p>
          <span aria-hidden="true" className="absolute -bottom-[34px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-select px-2 py-0.5 text-xs font-semibold text-white">
            Mobile developer, 9+ years
          </span>
        </div>
      </div>

      <h1 id="hero-title" className="m-0 mt-7 max-w-[960px] text-[clamp(28px,4vw,52px)] font-semibold leading-[1.2] tracking-[-0.03em]">
        I build{" "}
        <span aria-hidden="true" className="inline-block h-[0.95em] w-[0.7em] -rotate-6 rounded-[10px] border-[3px] border-ink bg-[#2F5D50] align-middle" />{" "}
        iPhone and Android apps for{" "}
        <span aria-hidden="true" className="inline-block h-[0.8em] w-[1em] rotate-[5deg] rounded-xl bg-[#FFD66B] align-middle" />{" "}
        your business, with 9+ years of experience behind them.
      </h1>

      <div className="relative flex flex-wrap justify-center gap-3">
        <Link href="#quote" className="rounded-[14px] bg-ink px-7 py-[18px] text-[17px] font-semibold text-white no-underline hover:bg-black">
          Get a free estimate
        </Link>
        <a
          href={siteConfig.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-[14px] border border-[#D6D6D2] bg-white px-6 py-[17px] text-[17px] font-semibold text-ink no-underline hover:border-ink"
        >
          <WhatsAppIcon /> WhatsApp me
        </a>
        <span aria-hidden="true" className="absolute -bottom-10 -right-24 hidden items-start gap-0.5 lg:flex">
          <svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#E5484D" stroke="#fff" strokeWidth="1.5" /></svg>
          <span className="mt-4 rounded-md bg-[#E5484D] px-2 py-0.5 text-[13px] font-semibold text-white">you</span>
        </span>
      </div>

      <p className="m-0 mt-6 text-[15px] text-muted-ink">
        Based in {siteConfig.location}. Working with clients in Nepal and abroad.
      </p>
      <ul aria-label="Apps I have built for" className="m-0 flex list-none flex-wrap justify-center gap-x-9 gap-y-3 p-0 text-[19px] font-extrabold tracking-[-0.02em] text-muted-ink">
        {featuredWork.map((w) => (
          <li key={w.id}>{w.name}</li>
        ))}
      </ul>
    </section>
  );
}

function WorkVisual({ work }) {
  if (work.screens?.length) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center gap-3 overflow-hidden rounded-md px-6" style={{ background: work.color }}>
        {work.screens.slice(0, 3).map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`${work.name} app screen ${i + 1}`}
            width={343}
            height={745}
            sizes="(min-width: 768px) 180px, 30vw"
            className="h-auto max-h-[90%] w-auto max-w-[30%] rounded-2xl shadow-xl"
          />
        ))}
      </div>
    );
  }
  return (
    <div className="flex aspect-[4/3] items-center justify-center rounded-md" style={{ background: work.color }}>
      <Image
        src={work.icon}
        alt={`${work.name} logo`}
        width={work.iconWide ? 280 : 140}
        height={work.iconWide ? 90 : 140}
        className={work.iconWide ? "h-auto w-[45%] rounded-xl bg-white p-3" : "h-auto w-[28%] rounded-[28%] shadow-xl"}
      />
    </div>
  );
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 pb-28 pt-12 md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <H2 id="work-title">Apps I&apos;ve built</H2>
        <Note>real apps, real users</Note>
      </div>
      <ul className="m-0 grid list-none grid-cols-1 gap-x-7 gap-y-10 p-0 md:grid-cols-2">
        {featuredWork.map((w) => {
          const body = (
            <>
              <span className="text-[13px] font-medium text-muted-ink">{w.name}</span>
              <WorkVisual work={w} />
              <div className="mt-2.5 flex justify-between gap-3">
                <h3 className="m-0 text-2xl font-semibold tracking-[-0.02em]">{w.summary}</h3>
                {w.year && <span className="whitespace-nowrap text-[15px] text-muted-ink">{w.year}</span>}
              </div>
              <div className="flex flex-wrap gap-2">
                {w.tags.map((t) => (
                  <span key={t} className="rounded-full border border-line bg-white px-3 py-1 text-sm">
                    {t}
                  </span>
                ))}
              </div>
            </>
          );
          return (
            <li key={w.id}>
              {w.link ? (
                <a href={w.link} target="_blank" rel="noopener noreferrer" className="flex flex-col gap-2 text-ink no-underline">
                  {body}
                </a>
              ) : (
                <div className="flex flex-col gap-2">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Services() {
  const rot = ["-rotate-[1.5deg]", "rotate-1", "-rotate-[0.5deg]", "rotate-[1.5deg]", "-rotate-1", "rotate-[0.8deg]"];
  return (
    <section id="services" aria-labelledby="services-title" className="border-y border-line bg-white">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-5 py-28 md:px-10">
        <div className="flex flex-col gap-2">
          <Note>not just one kind of app</Note>
          <H2 id="services-title">Apps for every kind of business</H2>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-7 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((it, i) => (
            <li key={it.title} className={`flex flex-col gap-2.5 p-7 shadow-[0_10px_24px_rgba(23,24,27,0.10)] ${rot[i % rot.length]}`} style={{ background: it.color }}>
              <h3 className="m-0 font-hand text-[32px] font-bold leading-[1.05]">{it.title}</h3>
              <p className="m-0 text-[15px] font-bold">{it.example}</p>
              <p className="m-0 text-base leading-normal">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section aria-labelledby="process-title" className="mx-auto flex max-w-[1240px] flex-col gap-12 px-5 py-28 md:px-10">
      <H2 id="process-title">How we&apos;d work together</H2>
      <ol className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((s, i) => {
          const last = i === processSteps.length - 1;
          return (
            <li key={s.title} className={`flex flex-col gap-2 rounded-2xl p-6 ${last ? "bg-ink text-white" : "border border-line bg-white"}`}>
              <span className={`text-[13px] font-semibold ${last ? "text-[#A9BEFF]" : "text-select"}`}>Step {i + 1}</span>
              <h3 className="m-0 text-xl font-semibold">{s.title}</h3>
              <p className={`m-0 text-base leading-normal ${last ? "text-[#D4D5D9]" : "text-body-ink"}`}>{s.text}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 pb-28 md:px-10">
      <div className="flex flex-col gap-3">
        <H2 id="pricing-title">Fixed prices, agreed first</H2>
        <p className="m-0 max-w-[620px] text-lg leading-normal text-body-ink">
          Every project gets a fixed quote after a free call. Pick a starting point:
        </p>
      </div>
      <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-3">
        {plans.map((p) => (
          <li key={p.title} className={`flex flex-col gap-4 rounded-[20px] bg-white p-8 ${p.highlight ? "border-2 border-select" : "border border-line"}`}>
            <h3 className="m-0 text-2xl font-extrabold tracking-[-0.02em]">{p.title}</h3>
            <p className="m-0 text-base leading-normal text-body-ink">{p.text}</p>
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px]">
              {p.includes.map((i) => (
                <li key={i} className="flex gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#23A35A" strokeWidth="2.5" aria-hidden="true" className="mt-0.5 shrink-0"><path d="M5 12l5 5L20 7" /></svg>
                  {i}
                </li>
              ))}
            </ul>
            <Link
              href={`/?package=${p.slug}#quote`}
              className={`mt-auto self-start rounded-[12px] px-5 py-3 text-[16px] font-semibold no-underline ${p.highlight ? "bg-ink text-white hover:bg-black" : "border-[1.5px] border-ink text-ink hover:bg-paper"}`}
            >
              Get a quote for this
            </Link>
          </li>
        ))}
      </ul>
      <p className="m-0 text-base text-body-ink">You own the app, the code and the store accounts.</p>
    </section>
  );
}

function Faq() {
  return (
    <section aria-labelledby="faq-title" className="mx-auto flex max-w-[880px] flex-col gap-6 px-5 pb-28 md:px-10">
      <H2 id="faq-title">Questions</H2>
      <div className="rounded-[20px] border border-line bg-white px-7">
        {faqs.map((f, i) => (
          <details key={f.q} className={`py-5 ${i < faqs.length - 1 ? "border-b border-line" : ""}`}>
            <summary className="cursor-pointer text-[19px] font-semibold">{f.q}</summary>
            <p className="mb-0 mt-3 text-[17px] leading-relaxed text-body-ink">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-[1240px] px-5 pb-20 md:px-10">
      <div className="flex flex-col items-center gap-6 rounded-[32px] bg-ink px-6 py-16 text-center text-white md:px-14 md:py-[72px]">
        <Note className="text-[#FFE27A]">got an idea?</Note>
        <h2 id="contact-title" className="m-0 text-[clamp(48px,7vw,96px)] font-extrabold leading-none tracking-[-0.05em] text-white">
          Let&apos;s talk.
        </h2>
        <p className="m-0 max-w-[480px] text-[19px] leading-normal text-[#D4D5D9]">I reply within a day. WhatsApp is fastest.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-[14px] bg-white px-7 py-[18px] text-[17px] font-semibold text-ink no-underline">
            <WhatsAppIcon /> WhatsApp me
          </a>
          <a href={`mailto:${siteConfig.email}`} className="rounded-[14px] border border-[#5B5E66] px-6 py-[17px] text-[17px] font-semibold text-white no-underline hover:border-white">
            Email me
          </a>
        </div>
        <div className="mt-6 flex w-full flex-col items-center gap-3">
          <h3 className="m-0 text-2xl font-extrabold text-white">Get a quote</h3>
          <p className="m-0 mb-4 max-w-[520px] text-[16px] text-[#D4D5D9]">
            Tell me about your project. I&apos;ll reply with questions or a fixed quote within a day.
          </p>
          <Suspense fallback={null}>
            <QuoteForm />
          </Suspense>
        </div>
        <p className="m-0 mt-2 text-[15px] text-[#B4B6BC]">
          {siteConfig.email} / {siteConfig.phone} / {siteConfig.location}
        </p>
      </div>
    </section>
  );
}

function Recruiters() {
  return (
    <section aria-labelledby="recruiters-title" className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 pb-20 md:px-10">
      <h2 id="recruiters-title" className="m-0 text-[26px] font-extrabold tracking-[-0.02em]">
        For recruiters and tech leads
      </h2>
      <p className="m-0 max-w-[720px] text-[17px] leading-relaxed text-body-ink">
        Senior mobile engineer with 9+ years in Flutter, React Native and native Android. Tech lead experience,
        App Store and Play Store releases, and team mentoring. Open to contract and full-time roles.
      </p>
      <ul className="m-0 grid list-none grid-cols-1 gap-x-8 gap-y-2 p-0 text-[15px] sm:grid-cols-2">
        {experiences.map((e) => (
          <li key={e.id} className="flex justify-between gap-4 border-b border-line py-2">
            <span>
              <strong>{e.company}</strong>, {e.title}
            </span>
            <span className="whitespace-nowrap text-muted-ink">{e.period.replace(" — ", " to ")}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3">
        <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer" className="rounded-[10px] border-[1.5px] border-ink px-5 py-3 font-semibold text-ink no-underline">
          Download resume
        </a>
        <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-[10px] border-[1.5px] border-[#C9CCD2] px-5 py-3 font-semibold text-ink no-underline">
          LinkedIn
        </a>
        <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" className="rounded-[10px] border-[1.5px] border-[#C9CCD2] px-5 py-3 font-semibold text-ink no-underline">
          GitHub
        </a>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Work />
      <Services />
      <Process />
      <Pricing />
      <Faq />
      <Contact />
      <Recruiters />
    </>
  );
}
