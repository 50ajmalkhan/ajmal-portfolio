"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/animated/reveal";
import { SectionHeading } from "@/components/animated/section-heading";
import { personal } from "@/content/personal";

export function Security() {
  return (
    <section id="security" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading
          eyebrow="Security"
          title={personal.tagline}
          subtitle={personal.securityPitch}
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: 1200 }}>
          {personal.securityFocus.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ rotateX: 6, rotateY: -6, y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                style={{ transformStyle: "preserve-3d" }}
                className="neon-border group relative h-full overflow-hidden rounded-2xl border border-line/60 bg-card/80 p-6 backdrop-blur dark:border-line-dark/60 dark:bg-card-dark/50"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-neon-pink/10 blur-2xl" />
                <span
                  style={{ transform: "translateZ(30px)" }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-neon-cyan/20 text-accent dark:text-accent-dark"
                >
                  <ShieldCheck size={18} />
                </span>
                <h3 style={{ transform: "translateZ(20px)" }} className="mt-4 font-display text-lg font-semibold tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted dark:text-muted-dark">{f.detail}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {personal.securitySteps.map((s, i) => (
            <Reveal key={s.step} delay={0.1 + i * 0.08}>
              <div className="relative h-full rounded-2xl border border-line/60 bg-bg/60 p-6 backdrop-blur dark:border-line-dark/60 dark:bg-bg-dark/40">
                <p className="text-neon font-mono text-sm font-semibold">{s.step}</p>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted dark:text-muted-dark">{s.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-10 text-center text-sm text-muted dark:text-muted-dark">
            Not sure if your app is safe?{" "}
            <a href="#contact" className="font-medium text-accent underline-offset-4 hover:underline dark:text-accent-dark">
              Tell me what you&apos;ve built
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
