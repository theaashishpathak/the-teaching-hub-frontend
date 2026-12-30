"use client";

import Image from "next/image";
import { useDesign } from "@/context/DesignContext";
import { founderData, learningJourneyStages, siteData, whyTthStrengths } from "@/data/site";
import { cn } from "@/lib/utils";
import { PageContainer } from "@/components/ui/page-container";
import { Button } from "@/components/ui/button";

export function AboutView() {
  const { direction } = useDesign();
  const isEditorial = direction === "editorial";

  return (
    <div>
      {/* Opening Band */}
      <section className="bg-[var(--bg)] border-b border-[var(--border)] py-14 sm:py-24">
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
                ABOUT / {siteData.fullTitle.toUpperCase()}
              </p>
              <h1
                className={cn(
                  "font-display tracking-tight leading-[1.02] text-[var(--ink)]",
                  isEditorial
                    ? "text-5xl sm:text-6xl font-normal"
                    : "text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em]"
                )}
              >
                Built for clarity and steady progress.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-muted)] max-w-2xl">
                {siteData.introductionBody}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)]">
                <Image
                  src="/images/study-desk-editorial.jpg"
                  alt="Warm natural daylight over an open academic notebook and textbooks"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Philosophy & Multi-Subject Statement */}
      <section
        className={cn(
          "py-20 sm:py-28 border-b border-[var(--border)]",
          isEditorial ? "bg-[var(--surface)]" : "bg-[var(--bg-alt)]"
        )}
      >
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
                ACADEMIC IDENTITY
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-[var(--ink)]">
                Structured for Classes 1 to 12 across school subjects.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base sm:text-lg leading-relaxed text-[var(--ink-muted)]">
              <p className="text-[var(--ink)] font-medium">{siteData.philosophyStatement}</p>
              <p>{siteData.multiSubjectStatement}</p>
              <p className="text-sm">
                Founded by <strong className="text-[var(--ink)]">{founderData.name}</strong> (
                {founderData.role}). Additional institutional milestones, confirmed board
                affiliations, and genuine classroom photographs will be published strictly after
                owner verification.
              </p>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Strengths */}
      <section className="bg-[var(--bg)] py-20 sm:py-28 border-b border-[var(--border)]">
        <PageContainer size="wide">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {whyTthStrengths.map((item) => (
              <div key={item.id} className="border-t border-[var(--border)] pt-5 space-y-3">
                <p className="font-mono-label text-xs text-[var(--accent)]">{item.number}</p>
                <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Learning Journey */}
      <section className="bg-[var(--bg-alt)] py-20 sm:py-28">
        <PageContainer size="wide" className="space-y-12">
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {learningJourneyStages.map((stage) => (
              <div key={stage.id} className="py-6 grid gap-4 md:grid-cols-12">
                <p className="md:col-span-2 font-mono-label text-xs text-[var(--accent)]">
                  {stage.step}
                </p>
                <h3 className="md:col-span-4 font-display text-xl font-semibold text-[var(--ink)]">
                  {stage.title}
                </h3>
                <p className="md:col-span-6 text-sm sm:text-base text-[var(--ink-muted)]">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button href="/programmes" variant="primary" size="lg">
              Explore Programmes
            </Button>
            <Button href="/founder" variant="outline" size="lg">
              Meet {founderData.name}
            </Button>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
