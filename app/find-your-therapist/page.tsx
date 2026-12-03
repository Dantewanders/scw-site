import { PageHero } from "@/components/Blocks";
import MatchFlow from "./MatchFlow";

export const metadata = {
  title: "Find Your Therapist",
  description: "Answer three quick questions and get matched with a licensed therapist at Seaside Counseling & Wellness in Mount Pleasant, SC. All clinicians are accepting new clients.",
};

export default function FindYourTherapist() {
  return (
    <>
      <PageHero eyebrow="Find your therapist" title="Three questions." accent="The right fit." intro="Tell us a little about what you're looking for and we'll show you the clinicians best suited to help. Every clinician is currently accepting new clients, and all accept the same insurance plans." />
      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <MatchFlow />
        <p className="mx-auto mt-12 max-w-3xl text-center text-xs text-ink/60">Your answers stay in your browser and aren&apos;t stored. In crisis? Call or text 988.</p>
      </section>
    </>
  );
}
