"use client";

import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/animated/reveal";
import { MagneticButton } from "@/components/animated/magnetic-button";
import { StationHeading, StationLayout, Terminal } from "@/components/terminal";
import { personal } from "@/content/personal";

const items = [
  { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}` },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/muhammad-ajmal-khan-210053170", href: personal.linkedin },
  { icon: Github, label: "GitHub", value: "github.com/50ajmalkhan", href: personal.github },
];

export function Contact() {
  return (
    <section id="contact" className="relative">
      <StationLayout side="center">
        <Reveal>
          <Terminal path="~/contact --open-portal">
            <div className="text-center">
              <StationHeading
                index="06"
                label="Let's build"
                title="Have a role, a product, or an idea worth shipping?"
                sub="I'm open to senior full-stack and AI engineering roles — remote or relocation. Not sure if your app is safe? Tell me what you've built. Quickest reply via email."
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton
                href={`mailto:${personal.email}`}
                className="shine relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-neon-cyan px-7 py-3.5 text-sm font-semibold text-[#031016] shadow-[0_0_40px_-6px_rgba(0,229,255,0.7)]"
              >
                <Mail size={16} />
                {personal.email}
              </MagneticButton>
              <MagneticButton
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/40 bg-[#050B12]/70 px-7 py-3.5 text-sm font-medium text-ink-dark transition-colors hover:border-neon-cyan hover:text-neon-cyan"
              >
                <Linkedin size={16} />
                Connect on LinkedIn
              </MagneticButton>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {items.map((it) => (
                <a
                  key={it.label}
                  href={it.href}
                  target={it.href.startsWith("http") ? "_blank" : undefined}
                  rel={it.href.startsWith("http") ? "noreferrer" : undefined}
                  className="group flex items-center gap-3 rounded-xl border border-neon-cyan/15 bg-white/[0.02] p-3.5 transition-colors hover:border-neon-cyan/50"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neon-cyan/10 text-neon-cyan">
                    <it.icon size={16} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-dark">{it.label}</span>
                    <span className="mt-0.5 block truncate text-sm text-ink-dark group-hover:text-neon-cyan">{it.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </Terminal>
        </Reveal>
      </StationLayout>
    </section>
  );
}
