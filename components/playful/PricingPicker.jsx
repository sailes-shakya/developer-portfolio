"use client";

import Link from "next/link";
import { useState } from "react";
import { plans } from "@/lib/data/site";

export default function PricingPicker() {
  const [selected, setSelected] = useState(plans.find((p) => p.highlight)?.slug || plans[0].slug);
  const current = plans.find((p) => p.slug === selected);

  return (
    <>
      <div role="radiogroup" aria-label="Choose a package" className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {plans.map((p) => {
          const on = p.slug === selected;
          return (
            <button
              key={p.slug}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setSelected(p.slug)}
              className={`relative flex flex-col gap-4 rounded-[20px] bg-white p-8 text-left transition-colors ${
                on ? "border-2 border-select" : "border border-line hover:border-[#C9CCD2]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute right-6 top-6 flex h-6 w-6 items-center justify-center rounded-full ${
                  on ? "bg-select" : "border-[1.5px] border-[#C9CCD2]"
                }`}
              >
                {on && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                )}
              </span>
              <span className="pr-8 text-2xl font-extrabold tracking-[-0.02em]">{p.title}</span>
              <span className="text-base leading-normal text-body-ink">{p.text}</span>
              <span className="flex flex-col gap-2 text-[15px]">
                {p.includes.map((i) => (
                  <span key={i} className="flex gap-2">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#23A35A" strokeWidth="2.5" aria-hidden="true" className="mt-0.5 shrink-0">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                    {i}
                  </span>
                ))}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <Link
          href={`/?package=${current.slug}#quote`}
          className="rounded-[14px] bg-ink px-7 py-4 text-[17px] font-semibold text-white no-underline hover:bg-black"
        >
          Continue with {current.title}
        </Link>
        <p className="m-0 text-base text-body-ink">You own the app, the code and the store accounts.</p>
      </div>
    </>
  );
}
