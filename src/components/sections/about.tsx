"use client";

import { Reveal } from "@/components/animated/reveal";
import { StationHeading, StationLayout, Terminal } from "@/components/terminal";
import { personal } from "@/content/personal";

export function About() {
  return (
    <section id="about" className="relative">
      <StationLayout side="left">
        <Reveal>
          <Terminal path="~/about">
            <StationHeading index="01" label="About" title="Senior engineer who ships full products end-to-end." />
            <div className="mt-6 space-y-4 text-pretty text-[15px] leading-relaxed text-muted-dark">
              {personal.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3">
              {personal.highlights.map((h) => (
                <div key={h.label} className="rounded-xl border border-neon-cyan/15 bg-white/[0.02] p-4">
                  <p className="text-neon font-display text-3xl font-semibold tracking-tight">{h.value}</p>
                  <p className="mt-1 text-xs text-muted-dark">{h.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-neon-mint">▸ {personal.location}</p>
          </Terminal>
        </Reveal>
      </StationLayout>
    </section>
  );
}
