import Link from "next/link";
import { team } from "@/lib/site";
import TeamGrid from "./TeamGrid";

export const metadata = { title: "Our Therapists & Clinicians", description: "Meet the 14 licensed therapists and counselors at Seaside Counseling & Wellness in Mount Pleasant, SC." };

export default function Team() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <p className="text-sm font-medium uppercase tracking-[0.14em] text-sea">Our clinicians</p>
      <h1 className="mt-3 max-w-3xl font-display text-5xl font-light tracking-tight sm:text-6xl">
        {team.length} clinicians. <em className="text-tide">One right fit.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-ink/65">
        Every clinician is accepting new clients. Not sure who to choose? <Link href="/find-your-therapist" className="font-medium text-tide underline underline-offset-4">Find your match in three questions</Link>, or request an appointment and we&apos;ll match you.
      </p>
      <TeamGrid team={team} />
    </section>
  );
}
