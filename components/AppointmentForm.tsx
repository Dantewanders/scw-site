"use client";
import { useEffect, useState } from "react";
import { LIVE, services, site, team } from "@/lib/site";

const field = "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[0.95rem] outline-none transition focus:border-tide focus:ring-2 focus:ring-glass";
const label = "mb-1.5 block text-sm font-medium text-ink/80";

export default function AppointmentForm() {
  const [sent, setSent] = useState(false);
  const [clinician, setClinician] = useState("");
  const [service, setService] = useState(services[1].title);

  // Prefill from ?clinician=slug&service=slug (set by profiles and the match flow)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = team.find((p) => p.slug === q.get("clinician"));
    if (c) setClinician(c.name);
    const s = services.find((x) => x.slug === q.get("service"));
    if (s) setService(s.title);
  }, []);

  if (sent)
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
        {LIVE ? (
          <>
            <p className="font-display text-2xl">Thank you. We&apos;ll be in touch soon.</p>
            <p className="mt-2 text-ink/70">A Client Specialist will reach out soon{clinician ? ` about scheduling with ${clinician.split(" ")[0]}` : " to match you with a clinician"}.</p>
          </>
        ) : (
          <>
            <p className="font-display text-2xl">Preview only: this request wasn&apos;t sent.</p>
            <p className="mt-2 text-ink/70">The form goes live at launch. To book now, call <a href={site.phoneHref} className="font-medium text-tide">{site.phone}</a>.</p>
          </>
        )}
      </div>
    );
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-4 rounded-2xl bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-8">
      {clinician && (
        <div className="flex items-center justify-between gap-3 rounded-xl bg-glass/60 px-4 py-3 text-sm sm:col-span-2">
          <span>Requesting <strong className="font-medium">{clinician}</strong></span>
          <button type="button" onClick={() => setClinician("")} className="text-tide underline underline-offset-2">Any clinician</button>
          <input type="hidden" name="clinician" value={clinician} />
        </div>
      )}
      <div><label htmlFor="name" className={label}>Full name</label><input id="name" name="name" required className={field} autoComplete="name" /></div>
      <div><label htmlFor="phone" className={label}>Phone</label><input id="phone" name="phone" type="tel" required className={field} autoComplete="tel" /></div>
      <div><label htmlFor="email" className={label}>Email</label><input id="email" name="email" type="email" required className={field} autoComplete="email" /></div>
      <div>
        <label htmlFor="contact" className={label}>Best way to reach you</label>
        <select id="contact" name="contact" className={field}><option>Call</option><option>Text</option><option>Email</option></select>
      </div>
      <div>
        <label htmlFor="service" className={label}>I&apos;m interested in</label>
        <select id="service" name="service" className={field} value={service} onChange={(e) => setService(e.target.value)}>
          {services.map((s) => <option key={s.slug}>{s.title}</option>)}
          <option>Not sure yet</option>
        </select>
      </div>
      <div>
        <label htmlFor="pay" className={label}>Paying with</label>
        <select id="pay" name="pay" className={field}><option>Insurance</option><option>Self-pay</option><option>Not sure</option></select>
      </div>
      <p className="text-xs leading-relaxed text-ink/65 sm:col-span-2">Please don&apos;t include health details here. We&apos;ll cover that privately when we call.</p>
      {!LIVE && <p className="rounded-xl bg-sun/60 px-4 py-2.5 text-xs text-ink/80 sm:col-span-2"><strong>Preview site:</strong> this form isn&apos;t connected yet. Requests won&apos;t be sent until launch.</p>}
      <button className="rounded-full bg-ink px-6 py-3.5 font-medium text-shell transition hover:bg-tide sm:col-span-2">Request an Appointment</button>
      <p className="text-center text-sm text-ink/70 sm:col-span-2">Prefer our secure patient portal? <a href={site.portal} target="_blank" rel="noopener" className="font-medium text-tide underline underline-offset-2">Request through Valant</a></p>
    </form>
  );
}
