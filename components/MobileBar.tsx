import Link from "next/link";
import { site } from "@/lib/site";

export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-ink/10 bg-shell/95 p-3 backdrop-blur sm:hidden">
      <a href={site.phoneHref} className="rounded-full py-3 text-center text-sm font-medium ring-1 ring-ink/15">Call</a>
      <Link href="/contact#appointment" className="rounded-full bg-ink py-3 text-center text-sm font-medium text-shell">Request an Appointment</Link>
    </div>
  );
}
