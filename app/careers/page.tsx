import { Eyebrow, PageHero } from "@/components/Blocks";
import { site } from "@/lib/site";

export const metadata = {
  title: "Careers: Join Our Team of Therapists",
  description: "Licensed therapists: join Seaside Counseling & Wellness in Mount Pleasant, SC. Flexible scheduling, a collaborative team and room to grow.",
};

const perks = [
  { t: "Flexible scheduling", d: "Build a caseload and schedule that supports your growth and your life." },
  { t: "Collaborative team", d: "Open communication, peer support and clinical supervision when you need it." },
  { t: "Room to grow", d: "Support for professional development, specialties and new modalities." },
  { t: "Full caseload support", d: "Client Specialists handle intake, matching and insurance so you can focus on care." },
];

export default function Careers() {
  const mail = `mailto:${site.email}?subject=${encodeURIComponent("Therapist application")}`;
  return (
    <>
      <PageHero eyebrow="Careers" title="Do your best work" accent="by the sea." intro="We're always glad to meet licensed therapists who care deeply about clients and want a supportive, collaborative practice to grow in." />
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          {perks.map((p) => (
            <div key={p.t} className="rounded-3xl bg-white p-8 ring-1 ring-ink/5">
              <h2 className="font-display text-2xl">{p.t}</h2>
              <p className="mt-3 leading-relaxed text-ink/65">{p.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <div className="rounded-[2.5rem] bg-ink px-8 py-14 text-shell sm:px-14">
          <Eyebrow light>Apply</Eyebrow>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-light tracking-tight">Licensed Therapist</h2>
          <p className="mt-4 max-w-xl text-shell/75">Send your resume and a short introduction. Our Clinical Director reviews every application and will reach out if there&apos;s a fit.</p>
          <a href={mail} className="mt-8 inline-block rounded-full bg-shell px-7 py-4 font-medium text-ink transition hover:bg-glass">Email your resume</a>
        </div>
      </section>
    </>
  );
}
