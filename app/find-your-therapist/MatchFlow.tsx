"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { concernOptions, findMatches, formatOptions, whoOptions } from "@/lib/match";
import { site } from "@/lib/site";

const steps = ["Who is therapy for?", "What's going on?", "How would you like to meet?"] as const;

export default function MatchFlow() {
  const [step, setStep] = useState(0);
  const [who, setWho] = useState("");
  const [concern, setConcern] = useState("");
  const [format, setFormat] = useState("");

  const options = [whoOptions, concernOptions, formatOptions][step] ?? [];
  const pick = (id: string) => {
    if (step === 0) setWho(id);
    if (step === 1) setConcern(id);
    if (step === 2) setFormat(id);
    setStep(step + 1);
  };
  const reset = () => { setStep(0); setWho(""); setConcern(""); setFormat(""); };

  if (step >= 3) {
    const matches = findMatches(who, concern);
    const service = formatOptions.find((f) => f.id === format)?.service ?? whoOptions.find((w) => w.id === who)?.service ?? "";
    const q = (slug?: string) => `/contact?${new URLSearchParams({ ...(slug ? { clinician: slug } : {}), service }).toString()}#appointment`;
    return (
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.14em] text-sea">Your matches</p>
            <h2 className="mt-2 font-display text-4xl font-light tracking-tight">Clinicians who fit what you&apos;re looking for</h2>
          </div>
          <button onClick={reset} className="text-sm font-medium text-tide underline underline-offset-4">Start over</button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {matches.map(({ clinician: p, reasons }) => (
            <article key={p.slug} className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink/5">
              <Link href={`/team/${p.slug}`} className="block aspect-[4/3] overflow-hidden bg-sand">
                <Image src={p.photo} alt={`${p.name}, ${p.creds}`} width={480} height={360} className="h-full w-full object-cover object-top" />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-glass px-2.5 py-1 text-xs font-medium text-tide"><span className="h-1.5 w-1.5 rounded-full bg-sea" />Accepting new clients</span>
                <h3 className="font-display text-2xl">{p.name}</h3>
                <p className="text-sm text-ink/65">{p.creds}{p.role ? ` · ${p.role}` : ""}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-ink/75">
                  {reasons.map((r) => <li key={r} className="flex gap-2"><span className="text-sea">✓</span>{r}</li>)}
                </ul>
                <div className="mt-auto grid gap-2 pt-6">
                  <Link href={q(p.slug)} className="rounded-full bg-ink px-5 py-3 text-center text-sm font-medium text-shell transition hover:bg-tide">Request {p.name.split(" ")[0]}</Link>
                  <Link href={`/team/${p.slug}`} className="rounded-full px-5 py-3 text-center text-sm font-medium ring-1 ring-ink/15 hover:ring-ink/40">View profile</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-3xl bg-sand p-7 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <p className="text-ink/75">Still not sure? A Client Specialist will hand-match you, usually within one business day.</p>
          <div className="mt-4 flex flex-wrap gap-3 sm:mt-0 sm:shrink-0">
            <Link href={q()} className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-shell">Have us match you</Link>
            <a href={site.phoneHref} className="rounded-full px-5 py-3 text-sm font-medium ring-1 ring-ink/15">Call {site.phone}</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center gap-2" aria-label={`Step ${step + 1} of 3`}>
        {steps.map((_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-tide" : "bg-ink/10"}`} />)}
      </div>
      <p className="mt-6 text-sm text-ink/65">Step {step + 1} of 3</p>
      <h2 className="mt-1 font-display text-3xl font-light tracking-tight sm:text-4xl">{steps[step]}</h2>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {options.map((o) => (
          <button key={o.id} onClick={() => pick(o.id)} className="rounded-2xl bg-white px-5 py-4 text-left text-[1.02rem] ring-1 ring-ink/10 transition hover:bg-glass/40 hover:ring-sea">
            {o.label}
          </button>
        ))}
      </div>
      {step > 0 && <button onClick={() => setStep(step - 1)} className="mt-6 text-sm text-ink/65 hover:text-ink">← Back</button>}
    </div>
  );
}
