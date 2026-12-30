import type { ReactNode } from "react";

/* A glass "terminal window" used for every content panel. */
export function Terminal({
  path,
  children,
  className = "",
}: {
  path: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-neon-cyan/20 bg-[#050B12]/75 shadow-[0_0_0_1px_rgba(0,229,255,0.04),0_30px_80px_-20px_rgba(0,229,255,0.18)] backdrop-blur-md ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-neon-cyan/10 bg-white/[0.02] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-neon-pink/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-neon-mint/80" />
        <span className="ml-3 truncate font-mono text-[11px] text-muted-dark">
          <span className="text-neon-mint">ajmal@portfolio</span>
          <span className="text-muted-dark">:</span>
          <span className="text-neon-cyan">{path}</span>
          <span className="text-muted-dark">$</span>
        </span>
      </div>
      <div className="p-6 md:p-8">{children}</div>
    </div>
  );
}

/* "// 02 — SECURITY" style eyebrow plus a big heading. */
export function StationHeading({ index, label, title, sub }: { index: string; label: string; title: string; sub?: string }) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-neon-cyan">
        <span className="text-muted-dark">{"//"} {index}</span> — {label}
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-balance text-ink-dark md:text-[40px]">
        {title}
      </h2>
      {sub && <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted-dark md:text-base">{sub}</p>}
    </div>
  );
}

/* Places a panel on the left or right of the screen, leaving the other half for the 3D station. */
export function StationLayout({ side, children }: { side: "left" | "right" | "center"; children: ReactNode }) {
  const align =
    side === "left" ? "md:mr-auto md:pr-[46%]" : side === "right" ? "md:ml-auto md:pl-[46%]" : "mx-auto max-w-3xl";
  return (
    <div className="mx-auto flex min-h-screen max-w-content items-center px-5 py-24 md:px-8">
      <div className={`w-full ${align}`}>{children}</div>
    </div>
  );
}
