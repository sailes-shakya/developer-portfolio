"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-20 mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-5 md:px-10">
      <Link
        href="/"
        aria-label="Sailesh Shakya, home"
        className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink font-extrabold text-white no-underline"
      >
        SS
      </Link>

      <nav aria-label="Main" className="hidden gap-1.5 rounded-2xl border border-line bg-white p-1.5 text-[15px] font-medium md:flex">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="rounded-[10px] px-4 py-2.5 text-ink no-underline hover:bg-paper">
            {l.label}
          </Link>
        ))}
        <Link href="/#contact" className="rounded-[10px] px-4 py-2.5 text-ink no-underline hover:bg-paper">
          Contact
        </Link>
        <Link href="/quote" className="rounded-[10px] bg-ink px-4 py-2.5 text-white no-underline hover:bg-black">
          Get a quote
        </Link>
      </nav>

      <button
        type="button"
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white md:hidden"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
        </svg>
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute left-5 right-5 top-[76px] flex flex-col rounded-2xl border border-line bg-white p-2 shadow-lg md:hidden"
        >
          {[...links, { href: "/#contact", label: "Contact" }, { href: "/quote", label: "Get a quote" }].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-[17px] font-medium text-ink no-underline hover:bg-paper"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
