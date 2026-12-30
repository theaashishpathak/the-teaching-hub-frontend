"use client";

import { useEffect, useRef, useState } from "react";
import { siteData } from "@/data/site";
import { cn } from "@/lib/utils";

type FooterParallaxWordmarkProps = {
  className?: string;
};

export function FooterParallaxWordmark({ className }: FooterParallaxWordmarkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shiftX, setShiftX] = useState(-36);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setShiftX(0);
      return;
    }

    let frameId = 0;

    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const progress = Math.min(
        1,
        Math.max(0, (viewportHeight - rect.top) / (viewportHeight * 0.75 + rect.height))
      );
      const nextShiftX = Math.round((-40 + progress * 80) * 10) / 10;
      setShiftX(nextShiftX);
    };

    const onScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none absolute inset-x-0 bottom-0 z-0 overflow-hidden flex justify-center",
        className
      )}
    >
      <p
        style={{
          transform: `translate3d(${shiftX}px, 0, 0)`,
        }}
        className="font-display font-bold uppercase leading-[0.82] tracking-[-0.04em] whitespace-nowrap text-[clamp(2.8rem,10.8vw,11.5rem)] text-[var(--ink)]/[0.06] will-change-transform transition-transform duration-150 ease-out"
      >
        {siteData.brandName}
      </p>
    </div>
  );
}
