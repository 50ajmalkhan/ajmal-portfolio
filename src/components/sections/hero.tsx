"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Download, Mail, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { MagneticButton } from "@/components/animated/magnetic-button";
import { personal } from "@/content/personal";

function RotatingRole() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % personal.rotatingRoles.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={idx}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 0.9, 0.32, 1] }}
          className="inline-block text-neon-cyan"
        >
          {personal.rotatingRoles[idx]}
        </motion.span>
      </AnimatePresence>
      <span className="caret ml-1 inline-block h-[1em] w-[2px] translate-y-1 bg-neon-cyan" />
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen flex-col items-center justify-end px-5 pb-14 pt-24 text-center">
      {/* The name is drawn in 3D; this heading is for screen readers, search engines and browsers without WebGL. */}
      <h1 className="hero-name-fallback font-display text-5xl font-semibold tracking-tight text-ink-dark md:text-7xl">
        {personal.name}
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="flex max-w-3xl flex-col items-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-neon-mint/30 bg-neon-mint/5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-neon-mint backdrop-blur">
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-neon-mint">
            <span className="absolute inset-0 animate-ping rounded-full bg-neon-mint/60" />
          </span>
          Available for senior roles · Remote / Relocation
        </span>

        <p className="mt-6 font-display text-2xl font-medium tracking-tight text-ink-dark md:text-4xl">
          I build as a <RotatingRole />
        </p>

        <p className="mt-5 inline-flex items-center gap-2 rounded-xl border border-neon-pink/30 bg-neon-pink/[0.06] px-4 py-2.5 text-sm font-medium text-ink-dark backdrop-blur md:text-base">
          <ShieldCheck size={18} className="shrink-0 text-neon-pink" />
          {personal.tagline}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <MagneticButton
            href="#contact"
            className="shine relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-neon-cyan px-6 py-3 text-sm font-semibold text-[#031016] shadow-[0_0_40px_-6px_rgba(0,229,255,0.7)]"
          >
            <Mail size={15} />
            Get in touch
          </MagneticButton>
          <MagneticButton
            href={personal.resumeUrl}
            download
            className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/40 bg-[#050B12]/70 px-6 py-3 text-sm font-medium text-ink-dark backdrop-blur transition-colors hover:border-neon-cyan hover:text-neon-cyan"
          >
            <Download size={15} />
            Download CV
          </MagneticButton>
        </div>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-dark">
          Currently shipping at{" "}
          <a href="https://workhub.ai/" target="_blank" rel="noreferrer" className="text-ink-dark hover:text-neon-cyan">
            WorkHub
          </a>{" "}
          ·{" "}
          <a href="https://www.protaige.com/" target="_blank" rel="noreferrer" className="text-ink-dark hover:text-neon-cyan">
            Protaigé
          </a>
        </p>

        <a
          href="#about"
          aria-label="Scroll to about"
          className="mt-6 inline-flex flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-dark hover:text-neon-cyan"
        >
          Scroll to enter
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <ArrowDown size={14} />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
