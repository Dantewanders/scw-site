import AppointmentForm from "@/components/AppointmentForm";
import { Eyebrow, PageHero } from "@/components/Blocks";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact & Request an Appointment",
  description: "Request an appointment with Seaside Counseling & Wellness in Mount Pleasant, SC. Call (854) 205-0552 or send a request online.",
};

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(`${site.street}, ${site.locality}, ${site.region} ${site.zip}`)}&output=embed`;

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's find" accent="your fit." intro="Tell us a little about what you're looking for. A Client Specialist will reach out to match you with a clinician and verify your insurance." />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 lg:grid-cols-[1.3fr_1fr] lg:px-8">
        <div id="appointment" className="scroll-mt-28 rounded-[2rem] bg-sand p-3 sm:p-4">
          <h2 className="px-4 pb-4 pt-4 font-display text-3xl font-light tracking-tight sm:px-5">Request an appointment</h2>
          <AppointmentForm />
        </div>
        <div className="space-y-8">
          <div>
            <Eyebrow>Call or text</Eyebrow>
            <a href={site.phoneHref} className="mt-2 block font-display text-3xl text-tide">{site.phone}</a>
          </div>
          <div>
            <Eyebrow>Email</Eyebrow>
            <a href={`mailto:${site.email}`} className="mt-2 block text-lg">{site.email}</a>
          </div>
          <div>
            <Eyebrow>Office</Eyebrow>
            <p className="mt-2 text-lg">{site.address}<br />{site.city}</p>
          </div>
          <div>
            <Eyebrow>Office hours</Eyebrow>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-lg">
              {site.hours.flatMap(([d, h]) => [<dt key={d} className="text-ink/70">{d}</dt>, <dd key={d + "h"}>{h}</dd>])}
            </dl>
          </div>
          <div className="overflow-hidden rounded-3xl ring-1 ring-ink/10">
            <iframe title="Map to Seaside Counseling & Wellness" src={mapSrc} className="h-72 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <p className="rounded-2xl bg-white p-5 text-sm leading-relaxed text-ink/65 ring-1 ring-ink/5">
            <strong className="text-ink">In crisis?</strong> Call or text 988 for the Suicide &amp; Crisis Lifeline, available 24/7, or call 911 in an emergency.
          </p>
        </div>
      </section>
    </>
  );
}
