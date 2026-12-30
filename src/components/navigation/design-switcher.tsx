"use client";

import { useDesign } from "@/context/DesignContext";
import { cn } from "@/lib/utils";
import type { DesignDirection } from "@/types/content";

const options: Array<{ value: DesignDirection; label: string; title: string }> = [
  {
    value: "experimental",
    label: "Experimental",
    title: "Experimental Swiss Kinetic Experience",
  },
  {
    value: "editorial",
    label: "Editorial",
    title: "Editorial Monograph Experience",
  },
];

export function DesignSwitcher({ floating = false }: { floating?: boolean }) {
  const { direction, setDirection } = useDesign();

  return (
    <div
      role="group"
      aria-label="Design experience switcher"
      className={cn(
        "inline-flex items-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg)]/92 backdrop-blur-md p-1",
        floating &&
          "fixed bottom-5 right-5 z-50 shadow-[0_8px_30px_rgba(0,0,0,0.22)]"
      )}
    >
      {options.map((opt) => {
        const active = direction === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            title={opt.title}
            onClick={() => setDirection(opt.value)}
            className={cn(
              "rounded-[var(--radius-sm)] px-3 py-1.5 text-[11px] font-mono-label tracking-tight transition-colors duration-150 cursor-pointer",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
              active
                ? "bg-[var(--accent)] text-[var(--accent-ink)] font-semibold"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
