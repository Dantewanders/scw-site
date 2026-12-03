import { PageHero } from "@/components/Blocks";
import { site } from "@/lib/site";

export const metadata = { title: "Privacy Policy" };

// DRAFT website privacy notice. Have SCW's counsel review before launch,
// and link SCW's HIPAA Notice of Privacy Practices once provided.
const sections = [
  { h: "What this policy covers", p: `This policy explains how ${site.name} handles information collected through this website. Health information you share as a client is protected under HIPAA and governed by our Notice of Privacy Practices, provided at intake.` },
  { h: "Information you give us", p: "When you request an appointment or contact us, we collect the details you enter, such as your name, phone number, email and preferred contact method. Please don't include health details in website forms; we'll discuss those privately." },
  { h: "Information collected automatically", p: "Like most websites, we use analytics and advertising tools that collect basic usage data such as pages visited, device type and approximate location. We configure these tools so they don't receive health information." },
  { h: "How we use it", p: "We use the information you submit only to respond to you, schedule care and verify insurance. We use aggregated website data to improve the site and our outreach. We don't sell your personal information." },
  { h: "Your choices", p: "You can ask us to update or delete the contact information you submitted through this site, and you can block cookies through your browser settings." },
  { h: "Contact", p: `Questions about this policy? Email ${site.email} or call ${site.phone}.` },
];

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="mx-auto max-w-3xl px-5 pb-24 lg:px-8">
        {sections.map((s) => (
          <div key={s.h} className="border-t border-ink/10 py-8">
            <h2 className="font-display text-2xl">{s.h}</h2>
            <p className="mt-3 leading-relaxed text-ink/70">{s.p}</p>
          </div>
        ))}
      </section>
    </>
  );
}
