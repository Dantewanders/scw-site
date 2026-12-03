import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/Blocks";
import PostCard from "@/components/PostCard";
import { fmtDate, posts } from "@/lib/posts";
import { BASE_URL, site } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    openGraph: { type: "article", title: p.title, description: p.excerpt, images: p.image ? [p.image] : undefined, publishedTime: p.date },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const i = posts.indexOf(p);
  const related = [...posts.slice(i + 1), ...posts.slice(0, i)].slice(0, 3);
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.excerpt,
    datePublished: p.date, image: p.image ? `${BASE_URL}${p.image}` : undefined,
    author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${BASE_URL}/blog/${p.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article className="mx-auto max-w-3xl px-5 pt-14 lg:pt-20">
        <Link href="/blog" className="text-sm text-ink/60 hover:text-ink">← Words from Our Therapists</Link>
        <p className="mt-8 text-xs font-medium uppercase tracking-[0.14em] text-sea">{fmtDate(p.date)} · {p.minutes} min read</p>
        <h1 className="mt-3 font-display text-4xl font-light leading-[1.1] tracking-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink/70">{p.excerpt}</p>
      </article>
      {p.image && (
        <div className="mx-auto mt-10 max-w-5xl px-5">
          <Image src={p.image} alt={p.imageAlt} width={p.imageW ?? 1400} height={p.imageH ?? 900} priority sizes="(min-width: 1024px) 1000px, 100vw" className="mx-auto h-auto max-h-[44rem] w-auto rounded-[2rem] bg-sand" />
        </div>
      )}
      <div className="prose-scw mx-auto max-w-3xl px-5 py-14" dangerouslySetInnerHTML={{ __html: p.html }} />
      <div className="mx-auto max-w-3xl px-5 pb-16">
        <div className="rounded-3xl bg-sand p-7 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <p className="text-ink/75">If this resonated, you don&apos;t have to work through it alone.</p>
          <div className="mt-4 flex shrink-0 flex-wrap gap-3 sm:mt-0">
            <Link href="/find-your-therapist" className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-shell transition hover:bg-tide">Find your therapist</Link>
            <a href={site.phoneHref} className="rounded-full px-5 py-3 text-sm font-medium ring-1 ring-ink/15">Call {site.phone}</a>
          </div>
        </div>
      </div>
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <h2 className="font-display text-3xl font-light tracking-tight">Keep reading</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">{related.map((r) => <PostCard key={r.slug} post={r} />)}</div>
      </section>
      <CtaBand />
    </>
  );
}
