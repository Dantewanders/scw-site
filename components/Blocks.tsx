import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`text-sm font-medium uppercase tracking-[0.14em] ${light ? "text-glass/80" : "text-sea"}`}>{children}</p>;
}

export function PageHero({ eyebrow, title, accent, intro, dark = false, children }: {
  eyebrow: string; title: string; accent?: string; intro?: string; dark?: boolean; children?: React.ReactNode;
}) {
  return (
    <section className={dark ? "bg-ink text-shell" : "relative overflow-hidden"}>
      {!dark && <div className="absolute -right-40 -top-48 h-[28rem] w-[28rem] rounded-full bg-glass/60 blur-3xl" aria-hidden />}
      <div className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <Eyebrow light={dark}>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-4xl font-display text-[2.6rem] font-light leading-[1.05] tracking-tight sm:text-6xl">
          {title}{accent && <> <em className={dark ? "text-glass" : "text-tide"}>{accent}</em></>}
        </h1>
        {intro && <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? "text-shell/75" : "text-ink/70"}`}>{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function Buttons({ dark = false, label = "Request an Appointment", href = "/contact#appointment" }: { dark?: boolean; label?: string; href?: string }) {
  return (
    <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
      <Link href={href} className={`rounded-full px-7 py-4 text-center font-medium transition ${dark ? "bg-shell text-ink hover:bg-glass" : "bg-ink text-shell hover:bg-tide"}`}>{label}</Link>
      <a href={site.phoneHref} className={`rounded-full px-7 py-4 text-center font-medium ring-1 transition ${dark ? "ring-shell/25 hover:ring-shell/60" : "ring-ink/15 hover:ring-ink/40"}`}>Call {site.phone}</a>
    </div>
  );
}

export function CtaBand({ title = "Ready when you are.", text = "Request an appointment and a Client Specialist will match you with the right clinician, usually within a day." }: { title?: string; text?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-8 py-16 text-shell sm:px-14 sm:py-20">
        <Image src="/img/scenes/dock-sunset.webp" alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover object-[50%_60%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/20" aria-hidden />
        <h2 className="relative max-w-2xl font-display text-4xl font-light tracking-tight sm:text-5xl">{title}</h2>
        <p className="relative mt-4 max-w-xl text-shell/80">{text}</p>
        <div className="relative"><Buttons dark /></div>
      </div>
    </section>
  );
}
