import Image from "next/image";
import Link from "next/link";
import { fmtDate, type Post } from "@/lib/posts";

export default function PostCard({ post, large = false }: { post: Post; large?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className={`group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink/5 transition hover:ring-sea/40 ${large ? "lg:grid lg:grid-cols-[1.2fr_1fr]" : ""}`}>
      <div className={`relative overflow-hidden bg-sand ${large ? "aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]" : "aspect-[16/10]"}`}>
        {post.image && <Image src={post.image} alt={post.imageAlt} fill sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"} className="object-cover transition duration-500 group-hover:scale-[1.03]" />}
      </div>
      <div className={`flex flex-1 flex-col ${large ? "p-8 lg:p-10" : "p-6"}`}>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-sea">{fmtDate(post.date)} · {post.minutes} min read</p>
        <h3 className={`mt-3 font-display leading-snug ${large ? "text-3xl lg:text-4xl" : "text-xl"}`}>{post.title}</h3>
        <p className={`mt-3 leading-relaxed text-ink/65 ${large ? "" : "line-clamp-3 text-[0.95rem]"}`}>{post.excerpt}</p>
        <span className="mt-auto pt-6 text-sm font-medium text-tide">Read more <span className="inline-block transition group-hover:translate-x-1">→</span></span>
      </div>
    </Link>
  );
}
