"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Clinician } from "@/lib/site";

const filters = ["All", "Children", "Teens", "Adults", "Couples", "Families"] as const;

export default function TeamGrid({ team }: { team: Clinician[] }) {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const shown = f === "All" ? team : team.filter((p) => p.ages.includes(f));
  return (
    <>
      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter by who they see">
        {filters.map((x) => (
          <button
            key={x}
            onClick={() => setF(x)}
            aria-pressed={f === x}
            className={`rounded-full px-4 py-2 text-sm transition ${f === x ? "bg-ink text-shell" : "bg-white text-ink/70 ring-1 ring-ink/10 hover:ring-ink/30"}`}
          >
            {x}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((p) => (
          <Link href={`/team/${p.slug}`} key={p.name} className="group">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
              <Image src={p.photo} alt={`${p.name}, ${p.creds}`} width={400} height={500} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
            </div>
            <h2 className="mt-4 font-display text-xl">{p.name}</h2>
            <p className="text-sm text-ink/55">{p.creds}{p.role ? ` · ${p.role}` : ""}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {p.focus.map((t) => <li key={t} className="rounded-full bg-glass/70 px-2.5 py-1 text-xs text-tide">{t}</li>)}
            </ul>
          </Link>
        ))}
      </div>
    </>
  );
}
