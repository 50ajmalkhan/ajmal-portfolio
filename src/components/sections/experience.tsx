"use client";

import { Reveal } from "@/components/animated/reveal";
import { StationHeading, StationLayout, Terminal } from "@/components/terminal";
import { education, experience } from "@/content/experience";

export function Experience() {
  return (
    <section id="experience" className="relative">
      <StationLayout side="right">
        <div className="space-y-5">
          <Reveal>
            <StationHeading index="05" label="Career" title="Six years of shipping, growing, and leading." />
          </Reveal>

          {experience.map((e, i) => (
            <Reveal key={e.company} delay={i * 0.05}>
              <Terminal path={`~/career/${e.company.toLowerCase().split(" ")[0]}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-ink-dark">{e.company}</h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-neon-cyan">{e.span}</span>
                </div>
                <p className="mt-1 text-sm text-muted-dark">{e.location}</p>
                {e.highlight && (
                  <p className="mt-3 inline-flex rounded-full border border-neon-mint/30 bg-neon-mint/10 px-3 py-1 font-mono text-[11px] text-neon-mint">
                    ▲ {e.highlight}
                  </p>
                )}
                {e.summary && <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-dark">{e.summary}</p>}

                <ul className="mt-4 space-y-1.5 border-l border-neon-cyan/20 pl-4">
                  {e.roles.map((r) => (
                    <li key={r.title} className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                      <span className="font-medium text-ink-dark">{r.title}</span>
                      <span className="font-mono text-[11px] text-muted-dark">{r.period}</span>
                    </li>
                  ))}
                </ul>

                {e.groups && (
                  <div className="mt-5 space-y-4">
                    {e.groups.map((g) => {
                      const security = g.heading === "Security";
                      return (
                        <div
                          key={g.heading}
                          className={security ? "rounded-lg border border-neon-pink/25 bg-neon-pink/[0.05] p-3.5" : ""}
                        >
                          <p className={`font-mono text-[11px] uppercase tracking-[0.18em] ${security ? "text-neon-pink" : "text-neon-cyan"}`}>
                            {security ? "⚑ " : "# "}
                            {g.heading}
                          </p>
                          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted-dark">
                            {g.items.map((it) => (
                              <li key={it} className="flex gap-2.5">
                                <span className={`mt-[3px] font-mono text-xs ${security ? "text-neon-mint" : "text-neon-cyan"}`}>
                                  {security ? "✓" : "›"}
                                </span>
                                <span>{it}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                )}

                {e.tech && (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {e.tech.map((t) => (
                      <span key={t} className="rounded-md border border-neon-cyan/20 px-2 py-0.5 font-mono text-[11px] text-ink-dark/85">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </Terminal>
            </Reveal>
          ))}

          <Reveal>
            <Terminal path="~/education">
              <h3 className="font-display text-xl font-semibold tracking-tight text-ink-dark">{education.degree}</h3>
              <p className="mt-1 text-sm text-muted-dark">{education.institution}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-neon-cyan">
                {education.location} · {education.period}
              </p>
            </Terminal>
          </Reveal>
        </div>
      </StationLayout>
    </section>
  );
}
