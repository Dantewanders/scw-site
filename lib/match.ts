import { team, type Age, type Clinician } from "./site";

export const whoOptions: { id: string; label: string; age: Age; service: string }[] = [
  { id: "me", label: "Myself", age: "Adults", service: "individual-therapy" },
  { id: "teen", label: "My teen (13–17)", age: "Teens", service: "family-child-therapy" },
  { id: "child", label: "My child (12 & under)", age: "Children", service: "family-child-therapy" },
  { id: "couple", label: "Us as a couple", age: "Couples", service: "couples-counseling" },
  { id: "family", label: "Our family", age: "Families", service: "family-child-therapy" },
];

export const concernOptions: { id: string; label: string; phrase: string; keys: string[] }[] = [
  { id: "anxiety", label: "Anxiety or stress", phrase: "anxiety & stress", keys: ["anxiety", "stress", "mindfulness"] },
  { id: "depression", label: "Depression or low mood", phrase: "depression", keys: ["depression", "self-esteem", "mood"] },
  { id: "trauma", label: "Trauma or PTSD", phrase: "trauma & PTSD", keys: ["trauma", "emdr", "tf-cbt", "victim"] },
  { id: "grief", label: "Grief or loss", phrase: "grief & loss", keys: ["grief", "loss"] },
  { id: "relationships", label: "Relationships", phrase: "relationships", keys: ["relationship", "couples", "family", "attachment"] },
  { id: "adhd", label: "ADHD, autism or behavior", phrase: "ADHD & behavior", keys: ["adhd", "autism", "behavior", "self-regulation", "play therapy"] },
  { id: "substance", label: "Substance use", phrase: "substance use", keys: ["substance", "recovery", "relapse"] },
  { id: "transitions", label: "Life changes", phrase: "life transitions", keys: ["transition", "identity", "existential"] },
  { id: "unsure", label: "Not sure yet", phrase: "", keys: [] },
];

export const formatOptions: { id: string; label: string; service?: string }[] = [
  { id: "office", label: "In our Mount Pleasant office" },
  { id: "online", label: "Online, by secure video", service: "online-therapy" },
  { id: "walk", label: "Walk & Talk, outdoors", service: "walk-and-talk-therapy" },
  { id: "any", label: "No preference" },
];

export type Match = { clinician: Clinician; reasons: string[] };

export function findMatches(whoId: string, concernId: string, limit = 3): Match[] {
  const who = whoOptions.find((w) => w.id === whoId);
  const concern = concernOptions.find((c) => c.id === concernId);
  if (!who) return [];
  const pool = team.filter((p) => p.ages.includes(who.age));
  return pool
    .map((p, i) => {
      const hay = [...p.focus, ...p.approaches, p.bio].join(" ").toLowerCase();
      const hits = (concern?.keys ?? []).filter((k) => hay.includes(k)).length;
      const reasons = [`Works with ${who.age.toLowerCase()}`];
      if (hits && concern) reasons.push(`Experienced with ${concern.phrase}`);
      const tag = p.focus.find((f) => concern?.keys.some((k) => f.toLowerCase().includes(k)));
      if (tag && !reasons.some((r) => r.toLowerCase().includes(tag.toLowerCase()))) reasons.push(tag);
      return { clinician: p, reasons, score: hits * 10 - i * 0.01 };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ clinician, reasons }) => ({ clinician, reasons }));
}
