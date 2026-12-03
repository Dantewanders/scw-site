import { CtaBand, PageHero } from "@/components/Blocks";
import { concerns, faqs, insurers } from "@/lib/site";

export const metadata = {
  title: "FAQ: Insurance, Scheduling & Therapy",
  description: "Answers about insurance, self-pay, online therapy, scheduling and choosing a therapist at Seaside Counseling & Wellness in Mount Pleasant, SC.",
};

export default function Faq() {
  const schema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero eyebrow="FAQ" title="Questions," accent="answered." />
      <section className="mx-auto grid max-w-7xl gap-16 px-5 pb-24 lg:grid-cols-[1.4fr_1fr] lg:px-8">
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {faqs.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                {f.q}<span className="text-2xl text-sea transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink/65">{f.a}</p>
            </details>
          ))}
        </div>
        <aside className="space-y-6">
          <div className="rounded-3xl bg-sand p-8">
            <h2 className="font-display text-2xl">Insurance we accept</h2>
            <ul className="mt-4 space-y-2 text-ink/75">{insurers.map((i) => <li key={i}>{i}</li>)}</ul>
            <p className="mt-4 text-sm text-ink/55">Discounted self-pay rate available. Credit cards accepted.</p>
          </div>
          <div className="rounded-3xl bg-white p-8 ring-1 ring-ink/5">
            <h2 className="font-display text-2xl">Concerns we treat</h2>
            <p className="mt-4 text-sm leading-7 text-ink/70">{concerns.join(" · ")}</p>
          </div>
        </aside>
      </section>
      <CtaBand />
    </>
  );
}
