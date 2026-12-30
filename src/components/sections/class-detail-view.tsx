"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useDesign } from "@/context/DesignContext";
import { academicClassDetails, programmeGroups } from "@/data/programmes";
import { subjectsData, subjectsDisclaimer } from "@/data/subjects";
import type { AcademicClassDetail } from "@/types/content";
import { cn } from "@/lib/utils";
import { PageContainer } from "@/components/ui/page-container";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export function ClassDetailView({ detail }: { detail: AcademicClassDetail }) {
  const { direction } = useDesign();
  const isEditorial = direction === "editorial";
  const group = programmeGroups.find((g) => g.id === detail.groupId);
  const stageSubjects = subjectsData.filter((s) =>
    s.applicableStages.includes(detail.groupId)
  );

  return (
    <div>
      <section className="bg-[var(--bg)] py-12 sm:py-20 border-b border-[var(--border)]">
        <PageContainer size="wide" className="space-y-8">
          <Link
            href="/programmes"
            className="inline-flex items-center gap-2 font-mono-label text-xs text-[var(--ink-muted)] hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            ALL PROGRAMMES
          </Link>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
                {detail.stageTitle.toUpperCase()} / {group?.classRange.toUpperCase()}
              </p>
              <h1
                className={cn(
                  "font-display leading-[1.02] text-[var(--ink)]",
                  isEditorial
                    ? "text-5xl sm:text-6xl font-normal"
                    : "text-5xl sm:text-7xl font-bold tracking-[-0.04em]"
                )}
              >
                {detail.label}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-muted)] max-w-2xl">
                {detail.overview}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Button href="#class-enquiry" variant="primary" size="lg">
                Enquire for {detail.label}
              </Button>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="bg-[var(--bg-alt)] py-16 sm:py-24 border-b border-[var(--border)]">
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="font-mono-label text-xs text-[var(--accent)]">SUBJECT APPLICABILITY</p>
                <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
                  Subjects for {detail.label}
                </h2>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {subjectsDisclaimer}
                </p>
              </div>

              <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {stageSubjects.map((subject) => (
                  <div key={subject.id} className="py-4 space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-medium text-[var(--ink)]">
                        {subject.name}
                      </h3>
                      <span className="font-mono-label text-[11px] text-[var(--accent)]">
                        {subject.isFounderSpecialty ? "CONFIRMED SPECIALTY" : "PLACEHOLDER"}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--ink-muted)]">{subject.availabilityNote}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="font-mono-label text-xs text-[var(--ink-muted)]">PROGRAMME RECORD</p>
              <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)] text-sm">
                <div className="py-4 flex justify-between gap-4">
                  <dt className="font-semibold text-[var(--ink)]">Stage</dt>
                  <dd className="text-[var(--ink-muted)]">
                    {detail.stageTitle} ({group?.classRange})
                  </dd>
                </div>
                <div className="py-4 flex justify-between gap-4">
                  <dt className="font-semibold text-[var(--ink)]">Board Alignment</dt>
                  <dd className="text-[var(--ink-muted)] text-right">{detail.boardStatus}</dd>
                </div>
                <div className="py-4 flex justify-between gap-4">
                  <dt className="font-semibold text-[var(--ink)]">Timings & Fees</dt>
                  <dd className="text-[var(--ink-muted)] text-right">Confirmed on enquiry</dd>
                </div>
              </dl>

              <div className="space-y-3 pt-2">
                <p className="font-mono-label text-[11px] text-[var(--ink-muted)]">
                  SWITCH CLASS (01 TO 12)
                </p>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
                  {academicClassDetails.map((cls) => (
                    <Link
                      key={cls.slug}
                      href={`/programmes/${cls.slug}`}
                      className={cn(
                        "py-2 text-center rounded-[var(--radius-sm)] font-mono-label text-xs font-semibold border transition-colors",
                        cls.slug === detail.slug
                          ? "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]"
                          : "border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                      )}
                    >
                      {cls.classNumber < 10 ? `0${cls.classNumber}` : cls.classNumber}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <section id="class-enquiry" className="bg-[var(--bg)] py-16 sm:py-24">
        <PageContainer size="narrow" className="space-y-6">
          <p className="font-mono-label text-xs text-[var(--accent)]">DIRECT CLASS ENQUIRY</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
            Ask about {detail.label} at The Teaching Hub
          </h2>
          <EnquiryForm initialClassSlug={detail.slug} />
        </PageContainer>
      </section>
    </div>
  );
}
