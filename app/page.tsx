import Image from "next/image";
import Link from "next/link";
import AppointmentForm from "@/components/AppointmentForm";
import HeroVideo from "@/components/HeroVideo";
import PostCard from "@/components/PostCard";
import { posts } from "@/lib/posts";
import { faqs, heroPoster, heroVideo, insurers, services, site, team } from "@/lib/site";

const steps = [
  { n: "01", t: "Reach out", d: "Request an appointment online or call. It takes about two minutes." },
  { n: "02", t: "Get matched", d: "A Client Specialist pairs you with the right clinician and verifies your insurance." },
  { n: "03", t: "Start feeling better", d: "Meet in our Mount Pleasant office, outdoors, or online. Whatever fits your life." },
];

export default function Home() {
  const faces = team.slice(0, 5);
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-glass/70 blur-3xl" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-14 lg:grid-cols-[1.15fr_1fr] lg:px-8 lg:pb-28 lg:pt-20">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-sea/30 bg-white/60 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-tide">
              <span className="h-1.5 w-1.5 rounded-full bg-sea" /> Mount Pleasant · Online across SC
            </p>
            <h1 className="font-display text-[2.9rem] font-light leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.6rem]">
              Therapy that meets you <em className="font-normal text-tide">where you are.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
              {team.length} licensed clinicians, plus medication management, for individuals, couples, families and kids. Most major insurance accepted.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link href="#appointment" className="text-center rounded-full bg-ink px-7 py-4 font-medium text-shell transition hover:bg-tide">Request an Appointment</Link>
              <a href={site.phoneHref} className="text-center rounded-full border border-ink/15 px-7 py-4 font-medium transition hover:border-ink/40">Call {site.phone}</a>
            </div>
            <Link href="/find-your-therapist" className="group mt-8 flex max-w-md items-center gap-4 rounded-2xl bg-white/70 p-3 pr-5 ring-1 ring-ink/10 transition hover:ring-sea">
              <div className="flex shrink-0 -space-x-3">
                {faces.map((p) => (
                  <Image key={p.name} src={p.photo} alt="" width={44} height={44} className="h-11 w-11 rounded-full border-2 border-shell object-cover" />
                ))}
              </div>
              <span className="text-sm leading-snug">
                <span className="block font-medium text-ink">Not sure who to see?</span>
                <span className="text-tide">Find your match in 3 questions <span className="inline-block transition group-hover:translate-x-1">→</span></span>
              </span>
            </Link>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
            <div className="relative aspect-[9/14] overflow-hidden rounded-[2rem] bg-gradient-to-br from-tide to-ink lg:rounded-[2.5rem]">
              <HeroVideo src={heroVideo} poster={heroPoster} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
              <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-shell/90 p-5 backdrop-blur">
                <p className="font-display text-lg leading-snug">&ldquo;Where healing begins.&rdquo;</p>
                <p className="mt-1 text-sm text-ink/60">In-person, outdoors, or online.</p>
              </div>
            </div>
            <div className="absolute -left-6 top-10 hidden rounded-2xl bg-white px-5 py-4 shadow-lg shadow-ink/5 sm:block">
              <p className="font-display text-3xl text-tide">{team.length}</p>
              <p className="text-xs text-ink/60">clinicians accepting<br />new clients</p>
            </div>
          </div>
        </div>
      </section>

      <section id="insurance" className="border-y border-ink/5 bg-sand">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 py-8 lg:flex-row lg:justify-between lg:px-8">
          <p className="shrink-0 text-sm font-medium uppercase tracking-[0.14em] text-ink/60">In network with</p>
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-[0.95rem] text-ink/75">
            {insurers.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.14em] text-sea">How we help</p>
            <h2 className="mt-3 font-display text-4xl font-light tracking-tight sm:text-5xl">Care for every season of life.</h2>
          </div>
          <p className="max-w-sm text-ink/65">Anxiety, depression, trauma, grief, ADHD, relationships, recovery and more, with a specialist for each.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.slug} href={s.href}>
              <div className={`group flex h-full flex-col justify-between rounded-3xl p-7 transition ${s.featured ? "bg-ink text-shell" : "bg-white ring-1 ring-ink/5 hover:ring-sea/40"}`}>
                <div>
                  {s.featured && <span className="mb-4 inline-block rounded-full bg-brass/90 px-3 py-1 text-xs font-medium text-ink">Now offering</span>}
                  <h3 className="font-display text-2xl">{s.title}</h3>
                  <p className={`mt-3 leading-relaxed ${s.featured ? "text-shell/75" : "text-ink/65"}`}>{s.blurb}</p>
                </div>
                <span className={`mt-8 text-sm font-medium ${s.featured ? "text-glass" : "text-tide"}`}>Learn more →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-glass/50">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <h2 className="max-w-2xl font-display text-4xl font-light tracking-tight sm:text-5xl">Getting started is the hardest part. <em className="text-tide">We make it easy.</em></h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="border-t border-ink/15 pt-6">
                <p className="font-display text-sm text-sea">{s.n}</p>
                <h3 className="mt-2 font-display text-2xl">{s.t}</h3>
                <p className="mt-3 leading-relaxed text-ink/65">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.14em] text-sea">Our clinicians</p>
            <h2 className="mt-3 font-display text-4xl font-light tracking-tight sm:text-5xl">The right fit matters.</h2>
            <p className="mt-3 text-ink/65">All {team.length} clinicians are accepting new clients.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/find-your-therapist" className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-shell transition hover:bg-tide">Find your match</Link>
            <Link href="/team" className="rounded-full px-5 py-3 text-sm font-medium ring-1 ring-ink/15 hover:ring-ink/40">Meet everyone</Link>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {team.slice(0, 6).map((p) => (
            <Link href={`/team/${p.slug}`} key={p.name} className="group">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
                <Image src={p.photo} alt={`${p.name}, ${p.creds}`} width={320} height={400} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
              </div>
              <p className="mt-3 font-medium">{p.name}</p>
              <p className="text-sm text-ink/65">{p.creds}{p.role ? ` · ${p.role}` : ""}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-sand/60">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.14em] text-sea">Words from our therapists</p>
              <h2 className="mt-3 font-display text-4xl font-light tracking-tight sm:text-5xl">Ideas for feeling better.</h2>
            </div>
            <Link href="/blog" className="text-sm font-medium text-tide">All articles →</Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-5 py-24 lg:grid-cols-2 lg:px-8">
        <div id="faq">
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-sea">Questions</p>
          <h2 className="mt-3 font-display text-4xl font-light tracking-tight">Good to know</h2>
          <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            {faqs.slice(0, 5).map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  {f.q}<span className="text-xl text-sea transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-ink/65">{f.a}</p>
              </details>
            ))}
          </div>
          <Link href="/faq" className="mt-6 inline-block text-sm font-medium text-tide">All questions →</Link>
        </div>
        <div id="appointment" className="scroll-mt-28 rounded-[2rem] bg-sand p-3 sm:p-4">
          <div className="px-4 pb-5 pt-4 sm:px-5">
            <h2 className="font-display text-3xl font-light tracking-tight sm:text-4xl">Request an appointment</h2>
            <p className="mt-2 text-ink/65">Prefer to talk? Call <a href={site.phoneHref} className="font-medium text-tide">{site.phone}</a>.</p>
          </div>
          <AppointmentForm />
        </div>
      </section>
    </>
  );
}
