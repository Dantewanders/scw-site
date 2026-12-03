import data from "@/content/posts.json";

export type Post = {
  slug: string; date: string; title: string; excerpt: string; image: string | null; imageAlt: string; imageW?: number; imageH?: number;
  html: string; minutes: number; oldPath: string;
};

export const posts: Post[] = (data as Post[]).slice().sort((a, b) => b.date.localeCompare(a.date));

export const fmtDate = (d: string) =>
  new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
