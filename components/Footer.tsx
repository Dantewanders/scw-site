import Link from "next/link";
import { site } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-ink text-shell/80">
      <div className="border-b border-shell/10 bg-tide/40">
        <p className="mx-auto max-w-7xl px-5 py-3 text-center text-sm lg:px-8">
          In crisis? Call or text <a href="tel:988" className="font-semibold text-shell underline underline-offset-2">988</a> for the Suicide &amp; Crisis Lifeline, available 24/7. For emergencies, call 911.
        </p>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Logo white className="h-16 w-auto" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Therapy and medication management in Mount Pleasant, and online anywhere in South Carolina.
          </p>
        </div>
        <div className="text-sm leading-7">
          <p className="mb-2 font-medium text-shell">Visit</p>
          <p>{site.address}<br />{site.city}</p>
          <p className="mt-2">{site.hours.map(([d, h]) => <span key={d} className="block">{d}: {h}</span>)}</p>
          <p className="mt-2"><a href={site.phoneHref} className="hover:text-shell">{site.phone}</a><br /><a href={`mailto:${site.email}`} className="hover:text-shell">{site.email}</a></p>
        </div>
        <div className="text-sm leading-7">
          <p className="mb-2 font-medium text-shell">Explore</p>
          <ul>
            <li><Link href="/services" className="hover:text-shell">Services</Link></li>
            <li><Link href="/medication-management" className="hover:text-shell">Medication Management</Link></li>
            <li><Link href="/team" className="hover:text-shell">Our Team</Link></li>
            <li><Link href="/blog" className="hover:text-shell">Words from Our Therapists</Link></li>
            <li><Link href="/faq" className="hover:text-shell">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-shell">Contact</Link></li>
            <li><Link href="/careers" className="hover:text-shell">Careers</Link></li>
            <li><Link href="/privacy" className="hover:text-shell">Privacy Policy</Link></li>
            <li className="pt-2"><a href={site.instagram} className="hover:text-shell">Instagram</a> · <a href={site.facebook} className="hover:text-shell">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 pb-24 text-xs sm:pb-8 text-shell/65 sm:flex-row lg:px-8">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p>Website by <a href="https://tridentmediamanagement.com" className="hover:text-shell">Trident Media Management</a></p>
      </div>
    </footer>
  );
}
