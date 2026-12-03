import { CtaBand, PageHero } from "@/components/Blocks";
import PostCard from "@/components/PostCard";
import { posts } from "@/lib/posts";

export const metadata = {
  title: "Words from Our Therapists",
  description: "Articles from the therapists at Seaside Counseling & Wellness on anxiety, relationships, grief, stress, parenting and everyday mental health.",
};

export default function Blog() {
  const [first, ...rest] = posts;
  return (
    <>
      <PageHero eyebrow="Blog" title="Words from" accent="our therapists." intro="Reflections and practical ideas from the Seaside team on anxiety, relationships, grief, stress and the everyday work of feeling better." />
      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <PostCard post={first} large />
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
