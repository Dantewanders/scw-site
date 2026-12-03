"use client";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";
import Logo from "./Logo";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/medication-management", label: "Medication Management" },
  { href: "/team", label: "Our Team" },
  { href: "/find-your-therapist", label: "Find Your Therapist" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-shell/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 lg:px-8">
        <Link href="/" aria-label={site.name} onClick={() => setOpen(false)}><Logo /></Link>
        <nav className="hidden items-center gap-6 whitespace-nowrap text-[0.92rem] text-ink/75 xl:flex">
          {nav.map((n) => <Link key={n.href} href={n.href} className="transition hover:text-ink">{n.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <a href={site.phoneHref} className="hidden whitespace-nowrap text-sm font-medium text-tide 2xl:block">{site.phone}</a>
          <Link href="/contact#appointment" className="hidden whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-shell transition hover:bg-tide sm:block">Request an Appointment</Link>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-ink/15 xl:hidden">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden><path d={open ? "M3 3l12 12M15 3L3 15" : "M2 5h14M2 9h14M2 13h14"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-ink/5 bg-shell px-5 pb-6 xl:hidden">
          <nav className="flex flex-col py-2 text-lg">
            {nav.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-ink/5 py-3.5">{n.label}</Link>)}
          </nav>
          <div className="mt-4 grid gap-3">
            <Link href="/contact#appointment" onClick={() => setOpen(false)} className="rounded-full bg-ink px-5 py-3.5 text-center font-medium text-shell">Request an Appointment</Link>
            <a href={site.phoneHref} className="rounded-full px-5 py-3.5 text-center font-medium ring-1 ring-ink/15">Call {site.phone}</a>
          </div>
        </div>
      )}
    </header>
  );
}
