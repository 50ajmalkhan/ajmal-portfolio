"use client";

import { Reveal } from "@/components/animated/reveal";
import { StationHeading, StationLayout, Terminal } from "@/components/terminal";
import { personal } from "@/content/personal";

export function Security() {
  return (
    <section id="security" className="relative">
      <StationLayout side="right">
        <Reveal>
          <Terminal path="~/security --scan">
            <StationHeading index="02" label="Security" title={personal.tagline} sub={personal.securityPitch} />

            <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-dark">What I look for</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {personal.securityFocus.map((f) => (
                <li key={f.title} className="group rounded-lg border border-neon-pink/20 bg-neon-pink/[0.04] px-3 py-2.5">
                  <p className="flex items-center gap-2 font-mono text-[13px] text-ink-dark">
                    <span className="text-neon-pink group-hover:hidden">✗</span>
                    <span className="hidden text-neon-mint group-hover:inline">✓</span>
                    {f.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-dark">{f.detail}</p>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {personal.securitySteps.map((s) => (
                <div key={s.step} className="rounded-lg border border-neon-mint/20 bg-neon-mint/[0.04] p-3">
                  <p className="font-mono text-xs text-neon-mint">
                    {s.step} · {s.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-dark">{s.detail}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 font-mono text-sm text-muted-dark">
              <span className="text-neon-mint">$</span> Not sure if your app is safe?{" "}
              <a href="#contact" className="text-neon-cyan underline-offset-4 hover:underline">
                Tell me what you&apos;ve built →
              </a>
            </p>
          </Terminal>
        </Reveal>
      </StationLayout>
    </section>
  );
}
