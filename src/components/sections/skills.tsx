"use client";

import { Reveal } from "@/components/animated/reveal";
import { StationHeading, StationLayout, Terminal } from "@/components/terminal";
import { skillGroups } from "@/content/skills";

const groupColor: Record<string, string> = {
  Security: "text-neon-pink border-neon-pink/30",
  "AI / ML": "text-neon-violet border-neon-violet/30",
};

export function Skills() {
  const total = new Set(skillGroups.flatMap((g) => g.items)).size;
  return (
    <section id="skills" className="relative">
      <StationLayout side="left">
        <Reveal>
          <Terminal path="~/stack">
            <StationHeading
              index="03"
              label="Tech stack"
              title="Tools I reach for, organized by where they fit."
              sub={`${total} technologies. In the galaxy: security at the core, then AI, the full stack and the cloud.`}
            />
            <div className="mt-7 space-y-4">
              {skillGroups.map((g) => (
                <div key={g.title}>
                  <p className={`font-mono text-[11px] uppercase tracking-[0.18em] ${(groupColor[g.title] ?? "text-neon-cyan").split(" ")[0]}`}>
                    {g.title}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <li
                        key={s}
                        className={`rounded-md border bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-ink-dark transition-colors hover:bg-neon-cyan/10 ${
                          (groupColor[g.title] ?? "border-neon-cyan/20").split(" ")[1] ?? "border-neon-cyan/20"
                        }`}
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Terminal>
        </Reveal>
      </StationLayout>
    </section>
  );
}
