import Link from "next/link";
import { CtaBand, PageHero } from "@/components/Blocks";
import { concerns, services } from "@/lib/site";

export const metadata = {
  title: "Counseling Services in Mount Pleasant, SC",
  description: "Individual, couples, family and child therapy, walk & talk therapy, online therapy across SC and medication management at Seaside Counseling & Wellness.",
};

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Care for every" accent="season of life." intro="Therapy for individuals, couples, families and kids, plus medication management. In our Mount Pleasant office, outdoors, or online anywhere in South Carolina." />
      <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-20 md:grid-cols-2 lg:px-8">
        {services.map((s) => (
          <Link key={s.slug} href={s.href} className={`group flex flex-col justify-between rounded-3xl p-8 transition ${s.featured ? "bg-ink text-shell md:col-span-2" : "bg-white ring-1 ring-ink/5 hover:ring-sea/40"}`}>
            <div>
              {s.featured && <span className="mb-4 inline-block rounded-full bg-brass px-3 py-1 text-xs font-medium text-ink">Now offering</span>}
              <h2 className="font-display text-3xl">{s.title}</h2>
              <p className={`mt-3 max-w-xl leading-relaxed ${s.featured ? "text-shell/75" : "text-ink/65"}`}>{s.blurb}</p>
            </div>
            <span className={`mt-8 text-sm font-medium ${s.featured ? "text-glass" : "text-tide"}`}>Learn more <span className="inline-block transition group-hover:translate-x-1">→</span></span>
          </Link>
        ))}
      </section>
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <h2 className="font-display text-4xl font-light tracking-tight">What we help with</h2>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {concerns.map((c) => <li key={c} className="rounded-full bg-white px-4 py-2 text-ink/80 ring-1 ring-ink/5">{c}</li>)}
          </ul>
        </div>
      </section>
      <div className="pt-24"><CtaBand /></div>
    </>
  );
}
