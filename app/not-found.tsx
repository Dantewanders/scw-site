import { Buttons, PageHero } from "@/components/Blocks";

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="This page drifted" accent="out to sea." intro="The page you're looking for has moved or no longer exists. Let's get you back on course.">
      <Buttons />
    </PageHero>
  );
}
