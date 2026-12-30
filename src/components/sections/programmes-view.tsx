"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useDesign } from "@/context/DesignContext";
import { programmeGroups } from "@/data/programmes";
import { siteData } from "@/data/site";
import { cn } from "@/lib/utils";
import { PageContainer } from "@/components/ui/page-container";
import { Button } from "@/components/ui/button";

export function ProgrammesView() {
  const { direction } = useDesign();
  const isEditorial = direction === "editorial";

  return (
    <div>
      <section className="bg-[var(--bg)] py-14 sm:py-24 border-b border-[var(--border)]">
        <PageContainer size="wide" className="space-y-5">
          <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
            ACADEMIC PROGRAMMES / {siteData.classCoverage.toUpperCase()}
          </p>
          <h1
            className={cn(
              "font-display leading-[1.02] text-[var(--ink)] max-w-4xl",
              isEditorial
                ? "text-5xl sm:text-6xl font-normal"
                : "text-5xl sm:text-7xl font-bold tracking-[-0.04em]"
            )}
          >
            Four school stages. Every class from 1 to 12.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-muted)] max-w-2xl">
            Select any individual class below to open its dedicated programme page and enquire
            about subject availability.
          </p>
        </PageContainer>
      </section>

      <div>
        {programmeGroups.map((group, idx) => (
          <article
            key={group.id}
            id={group.id}
            className={cn(
              "scroll-mt-24 py-16 sm:py-20 border-b border-[var(--border)] last:border-b-0",
              idx % 2 === 0 ? "bg-[var(--bg-alt)]" : "bg-[var(--bg)]"
            )}
          >
            <PageContainer size="wide" className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center gap-3 font-mono-label text-xs text-[var(--accent)]">
                  <span>{group.indexLabel}</span>
                  <span>/</span>
                  <span>{group.classRange.toUpperCase()}</span>
                </div>
                <h2 className="font-display text-4xl font-semibold text-[var(--ink)]">
                  {group.title}
                </h2>
                <p className="text-base font-medium text-[var(--ink)]">{group.tagline}</p>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                  {group.summary}
                </p>
                <p className="text-xs text-[var(--ink-muted)] pt-1">{group.parentNote}</p>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                  {group.classNumbers.map((num) => (
                    <Link
                      key={num}
                      href={`/programmes/class-${num}`}
                      className="group py-4 flex items-center justify-between gap-4 hover:pl-2 transition-all"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono-label text-xs text-[var(--accent)]">
                          {num < 10 ? `0${num}` : `${num}`}
                        </span>
                        <span className="font-display text-2xl font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                          Class {num}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)]"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>

                <Button href="/contact" variant="outline" size="sm">
                  Enquire for {group.title}
                </Button>
              </div>
            </PageContainer>
          </article>
        ))}
      </div>
    </div>
  );
}
