import Link from "next/link";
import { CtaBand } from "@/components/Blocks";
import { insurers, site } from "@/lib/site";

export const metadata = {
  title: { absolute: "Medication Management in Mount Pleasant, SC | Seaside Counseling & Wellness" },
  description: "Psychiatric medication management in Mount Pleasant, SC, coordinated with your therapy. Anxiety, depression, ADHD and more. Most major insurance accepted.",
};

const conditions = ["Anxiety", "Depression", "ADHD", "Bipolar disorder", "PTSD & trauma", "OCD", "Insomnia & sleep", "Mood changes"];

const points = [
  { t: "One coordinated team", d: "Your prescriber and therapist share a plan, so medication and therapy work together instead of in silos." },
  { t: "Thorough first visit", d: "A full evaluation of your history, symptoms and goals before any prescription decisions are made." },
  { t: "Ongoing follow-ups", d: "Regular check-ins to track how you're feeling, manage side effects and adjust as needed." },
  { t: "In person or online", d: "Visit our Mount Pleasant office or meet by secure video from anywhere in South Carolina." },
];

export default function MedManagement() {
  return (
    <>
      <section className="bg-ink text-shell">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1.3fr_1fr] lg:px-8 lg:py-28">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.14em] text-glass/80">Medication Management</p>
            <h1 className="mt-4 font-display text-5xl font-light leading-[1.05] tracking-tight sm:text-6xl">
              The right medication, <em className="text-glass">managed with care.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-shell/75">
              Psychiatric medication management in Mount Pleasant, coordinated with your therapy so you&apos;re never managing it alone.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/contact#appointment" className="rounded-full bg-shell px-7 py-4 font-medium text-ink transition hover:bg-glass">Book an Evaluation</Link>
              <a href={site.phoneHref} className="rounded-full border border-shell/25 px-7 py-4 font-medium transition hover:border-shell/60">Call {site.phone}</a>
            </div>
          </div>
          <div className="self-end rounded-3xl bg-shell/5 p-7 ring-1 ring-shell/10">
            <p className="text-sm font-medium text-glass">We help with</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-shell/85">
              {conditions.map((c) => <li key={c} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brass" />{c}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <h2 className="max-w-2xl font-display text-4xl font-light tracking-tight sm:text-5xl">Why Seaside for medication management</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {points.map((p) => (
            <div key={p.t} className="rounded-3xl bg-white p-8 ring-1 ring-ink/5">
              <h3 className="font-display text-2xl">{p.t}</h3>
              <p className="mt-3 leading-relaxed text-ink/65">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-light tracking-tight">Insurance accepted</h2>
            <p className="mt-2 max-w-xl text-ink/65">{insurers.join(" · ")}. Self-pay options available.</p>
          </div>
          <Link href="/contact#appointment" className="shrink-0 rounded-full bg-ink px-7 py-4 font-medium text-shell transition hover:bg-tide">Book an Evaluation</Link>
        </div>
      </section>
      <div className="pt-24"><CtaBand title="Start with an evaluation." text="Request an appointment and we'll schedule your first medication evaluation and verify your insurance." /></div>
    </>
  );
}
