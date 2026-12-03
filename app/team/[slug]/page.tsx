import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Buttons, CtaBand, Eyebrow } from "@/components/Blocks";
import { site, team } from "@/lib/site";

export function generateStaticParams() {
  return team.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = team.find((x) => x.slug === slug);
  return p ? { title: `${p.name}, ${p.creds} | Therapist in Mount Pleasant, SC`, description: p.bio.slice(0, 155) } : {};
}

export default async function Profile({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = team.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = team.filter((x) => x.slug !== p.slug && x.ages.some((a) => p.ages.includes(a))).slice(0, 4);
  const schema = {
    "@context": "https://schema.org", "@type": "Person", name: p.name, honorificSuffix: p.creds,
    jobTitle: p.role ?? "Therapist", image: p.photo, worksFor: { "@type": "MedicalBusiness", name: site.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-20">
        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-sand">
            <Image src={p.photo} alt={`${p.name}, ${p.creds}`} width={640} height={800} priority className="h-full w-full object-cover" />
          </div>
        </div>
        <div className="self-center">
          <Link href="/team" className="text-sm text-ink/65 hover:text-ink">← Our team</Link>
          <h1 className="mt-4 font-display text-5xl font-light tracking-tight sm:text-6xl">{p.name}</h1>
          <p className="mt-2 text-lg text-tide">{p.creds}{p.role ? ` · ${p.role}` : ""}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-glass px-3 py-1 text-sm font-medium text-tide"><span className="h-1.5 w-1.5 rounded-full bg-sea" />Accepting new clients</span>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{p.bio}</p>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <dt><Eyebrow>Works with</Eyebrow></dt>
              <dd className="mt-2">{p.ages.join(", ")}</dd>
            </div>
            <div>
              <dt><Eyebrow>Approaches</Eyebrow></dt>
              <dd className="mt-2">{p.approaches.join(", ")}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt><Eyebrow>Focus areas</Eyebrow></dt>
              <dd className="mt-3 flex flex-wrap gap-1.5">
                {p.focus.map((t) => <span key={t} className="rounded-full bg-glass/70 px-3 py-1 text-sm text-tide">{t}</span>)}
              </dd>
            </div>
            {(p.personal || p.candids) && (
              <div className="sm:col-span-2">
                <dt><Eyebrow>Outside the office</Eyebrow></dt>
                {p.personal && <dd className="mt-2 text-ink/70">{p.personal}</dd>}
                {p.candids && (
                  <dd className="mt-4 grid max-w-md grid-cols-2 gap-3">
                    {p.candids.map((c, i) => (
                      <div key={c} className={`aspect-square overflow-hidden rounded-2xl bg-sand ${i % 2 ? "rotate-[1.5deg]" : "-rotate-[1.5deg]"}`}>
                        <Image src={c} alt={`${p.name.split(" ")[0]} outside the office`} width={400} height={400} className="h-full w-full object-cover" />
                      </div>
                    ))}
                  </dd>
                )}
              </div>
            )}
          </dl>
          <Buttons label={`Request ${p.name.split(" ")[0]}`} href={`/contact?clinician=${p.slug}#appointment`} />
        </div>
      </section>

      {others.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <h2 className="font-display text-3xl font-light tracking-tight">You might also connect with</h2>
          <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {others.map((o) => (
              <Link key={o.slug} href={`/team/${o.slug}`} className="group">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
                  <Image src={o.photo} alt={`${o.name}, ${o.creds}`} width={360} height={450} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                </div>
                <p className="mt-3 font-medium">{o.name}</p>
                <p className="text-sm text-ink/65">{o.creds}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
