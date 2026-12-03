import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Buttons, CtaBand, Eyebrow, PageHero } from "@/components/Blocks";
import { serviceAreas, services, team, type Age } from "@/lib/site";

const list = services.filter((s) => !s.featured);
const matchAges: Record<string, Age[] | null> = {
  "individual-therapy": ["Adults", "Teens"],
  "couples-counseling": ["Couples"],
  "family-child-therapy": ["Children", "Families"],
  "walk-and-talk-therapy": null,
  "online-therapy": null,
};

export function generateStaticParams() {
  return list.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = list.find((x) => x.slug === slug);
  return s ? { title: s.seoTitle, description: s.seoDesc } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = list.find((x) => x.slug === slug);
  if (!s) notFound();
  const ages = matchAges[s.slug];
  const clinicians = (ages ? team.filter((p) => p.ages.some((a) => ages.includes(a))) : team).slice(0, 4);
  const others = list.filter((x) => x.slug !== s.slug);

  return (
    <>
      <PageHero eyebrow={s.title} title={s.title.replace(" Across SC", "")} accent={s.slug === "online-therapy" ? "across South Carolina." : "in Mount Pleasant."} intro={s.intro}>
        <Buttons />
      </PageHero>

      {s.image && (
        <div className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
          <div className="relative aspect-[21/9] overflow-hidden rounded-[2.5rem] bg-sand">
            <Image src={s.image} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
          </div>
        </div>
      )}

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 lg:grid-cols-[1fr_1.4fr] lg:px-8">
        <div className="rounded-3xl bg-sand p-8">
          <Eyebrow>{s.slug === "online-therapy" ? "A good fit for" : "We help with"}</Eyebrow>
          <ul className="mt-5 space-y-3">
            {s.who.map((w) => <li key={w} className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-sea" />{w}</li>)}
          </ul>
        </div>
        <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {s.expect.map((e) => (
            <div key={e.t} className="rounded-3xl bg-white p-7 ring-1 ring-ink/5">
              <h2 className="font-display text-xl">{e.t}</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/65">{e.d}</p>
            </div>
          ))}
        </div>
      </section>

      {s.slug === "online-therapy" && (
        <section className="bg-glass/50">
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
            <h2 className="font-display text-4xl font-light tracking-tight">Serving clients statewide</h2>
            <p className="mt-3 max-w-2xl text-ink/65">Our clinicians are licensed in South Carolina, so you can meet with us by video from anywhere in the state.</p>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {serviceAreas.map((a) => <li key={a} className="rounded-full bg-white px-4 py-2 ring-1 ring-ink/5">{a}</li>)}
            </ul>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-display text-4xl font-light tracking-tight">Clinicians for {s.short.toLowerCase()} care</h2>
          <Link href="/team" className="text-sm font-medium text-tide">See the full team →</Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {clinicians.map((p) => (
            <Link key={p.slug} href={`/team/${p.slug}`} className="group">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
                <Image src={p.photo} alt={`${p.name}, ${p.creds}`} width={360} height={450} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
              </div>
              <p className="mt-3 font-medium">{p.name}</p>
              <p className="text-sm text-ink/65">{p.creds}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <p className="text-sm text-ink/65">Other services</p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          <Link href="/medication-management" className="rounded-full bg-ink px-4 py-2 text-sm text-shell">Medication Management</Link>
          {others.map((o) => <Link key={o.slug} href={o.href} className="rounded-full bg-white px-4 py-2 text-sm ring-1 ring-ink/10 hover:ring-ink/30">{o.title}</Link>)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
