"use client";

import { useState } from "react";
import Image from "next/image";
import { useDesign } from "@/context/DesignContext";
import { programmeGroups } from "@/data/programmes";
import { subjectsData, subjectsDisclaimer } from "@/data/subjects";
import type { ProgrammeGroup } from "@/types/content";
import { cn } from "@/lib/utils";
import { PageContainer } from "@/components/ui/page-container";
import { Button } from "@/components/ui/button";

export function SubjectsView() {
  const { direction } = useDesign();
  const isEditorial = direction === "editorial";
  const [stageFilter, setStageFilter] = useState<"all" | ProgrammeGroup["id"]>("all");

  const visibleSubjects =
    stageFilter === "all"
      ? subjectsData
      : subjectsData.filter((s) => s.applicableStages.includes(stageFilter));

  return (
    <div>
      <section className="bg-[var(--bg)] py-14 sm:py-24 border-b border-[var(--border)]">
        <PageContainer size="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
                ACADEMIC DISCIPLINES
              </p>
              <h1
                className={cn(
                  "font-display leading-[1.02] text-[var(--ink)]",
                  isEditorial
                    ? "text-5xl sm:text-6xl font-normal"
                    : "text-5xl sm:text-7xl font-bold tracking-[-0.04em]"
                )}
              >
                Subjects across Classes 1 to 12.
              </h1>
              <p className="text-base leading-relaxed text-[var(--ink-muted)] max-w-2xl">
                {subjectsDisclaimer}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)]">
                <Image
                  src="/images/subjects-study-table.jpg"
                  alt="Study table with Mathematics, Science, and Literature textbooks"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="bg-[var(--bg-alt)] py-14 sm:py-20">
        <PageContainer size="wide" className="space-y-10">
          <div
            className="flex flex-wrap gap-2 border-b border-[var(--border)] pb-6"
            role="group"
            aria-label="Filter subjects by stage"
          >
            <button
              type="button"
              onClick={() => setStageFilter("all")}
              className={cn(
                "px-4 py-2 rounded-[var(--radius-sm)] font-mono-label text-xs border transition-colors cursor-pointer",
                stageFilter === "all"
                  ? "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] font-bold"
                  : "border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              )}
            >
              ALL STAGES
            </button>
            {programmeGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setStageFilter(group.id)}
                className={cn(
                  "px-4 py-2 rounded-[var(--radius-sm)] font-mono-label text-xs border transition-colors cursor-pointer",
                  stageFilter === group.id
                    ? "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] font-bold"
                    : "border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                )}
              >
                {group.title.toUpperCase()} ({group.classRange.toUpperCase()})
              </button>
            ))}
          </div>

          <div className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
            {visibleSubjects.map((subject, idx) => {
              const stages = programmeGroups
                .filter((g) => subject.applicableStages.includes(g.id))
                .map((g) => g.title)
                .join(", ");
              return (
                <div
                  key={subject.id}
                  className="py-7 grid gap-4 lg:grid-cols-12 lg:items-start"
                >
                  <span className="lg:col-span-1 font-mono-label text-xs text-[var(--accent)] pt-1">
                    0{idx + 1}
                  </span>
                  <div className="lg:col-span-3 space-y-1">
                    <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
                      {subject.name}
                    </h2>
                    <p className="font-mono-label text-[11px] text-[var(--ink-muted)]">
                      {subject.discipline.toUpperCase()}
                    </p>
                  </div>
                  <div className="lg:col-span-5 space-y-2">
                    <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                      {subject.summary}
                    </p>
                    <p className="text-xs text-[var(--ink-muted)]">{subject.availabilityNote}</p>
                  </div>
                  <div className="lg:col-span-3 lg:text-right space-y-1">
                    <p className="font-mono-label text-xs text-[var(--accent)]">
                      {subject.isFounderSpecialty ? "CONFIRMED" : "PLACEHOLDER"}
                    </p>
                    <p className="text-xs text-[var(--ink-muted)]">{stages}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <Button href="/contact" variant="primary" size="lg">
              Enquire About Subject Availability
            </Button>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
