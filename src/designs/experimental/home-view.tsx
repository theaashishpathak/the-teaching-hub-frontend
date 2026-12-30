"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Star } from "lucide-react";
import {
  faqsData,
  founderData,
  learningJourneyStages,
  siteData,
  whyTthStrengths,
} from "@/data/site";
import { googleReviews, googleReviewsSummary } from "@/data/reviews";
import { academicClassDetails, programmeGroups } from "@/data/programmes";
import { subjectsData, subjectsDisclaimer } from "@/data/subjects";
import type { ProgrammeGroup } from "@/types/content";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Accordion } from "@/components/ui/accordion";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Reveal } from "@/components/ui/reveal";

export function ExperimentalHomeView() {
  const [selectedClassNum, setSelectedClassNum] = useState<number>(10);
  const [activeStageId, setActiveStageId] = useState<ProgrammeGroup["id"]>("secondary");
  const [subjectFilter, setSubjectFilter] = useState<"all" | ProgrammeGroup["id"]>("all");
  const [activeJourneyIdx, setActiveJourneyIdx] = useState<number>(0);
  const [activeReviewIdx, setActiveReviewIdx] = useState<number>(0);

  const activeJourneyStage =
    learningJourneyStages[activeJourneyIdx] ?? learningJourneyStages[0];
  const activeReview = googleReviews[activeReviewIdx] ?? googleReviews[0];

  function getInitials(name: string): string {
    return name
      .split(" ")
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("");
  }

  const activeClass =
    academicClassDetails.find((c) => c.classNumber === selectedClassNum) ??
    academicClassDetails[0];
  const activeClassGroup = programmeGroups.find((g) => g.id === activeClass.groupId);

  const filteredSubjects =
    subjectFilter === "all"
      ? subjectsData
      : subjectsData.filter((s) => s.applicableStages.includes(subjectFilter));

  return (
    <div>
      {/* 1. Kinetic Swiss Poster Hero on Obsidian */}
      <section className="border-b border-[var(--border)]">
        <div className="mx-auto max-w-[1600px]">
          {/* Top Monumental Display Band */}
          <div className="px-4 sm:px-8 pt-10 pb-10 sm:pt-14 sm:pb-14 border-b border-[var(--border)] grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9 space-y-4 animate-hero-rise">
              <div className="flex flex-wrap items-center gap-3 font-mono-label text-xs">
                <span className="text-[var(--accent)]">THE TEACHING HUB (TTH)</span>
                <span className="text-[var(--ink-muted)]">/ FOUNDER: {siteData.ownerName}</span>
              </div>
              <h1 className="font-display text-5xl sm:text-7xl lg:text-[6.25rem] font-bold leading-[0.94] tracking-[-0.04em] text-[var(--ink)]">
                Learn it deeply.
                <br />
                <span className="text-[var(--accent)]">Own every class.</span>
              </h1>
            </div>
            <div className="lg:col-span-3 space-y-5 animate-hero-rise-delay">
              <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                {siteData.introductionLead}
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Button
                  href="/programmes"
                  variant="primary"
                  size="md"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Explore Classes
                </Button>
                <Button
                  href="/contact"
                  variant="outline"
                  size="md"
                  rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Enquire
                </Button>
              </div>
            </div>
          </div>

          {/* Interactive 01-12 Live Matrix + Architectural Image Split */}
          <div className="grid lg:grid-cols-12">
            {/* Left: Interactive 01 to 12 Class Matrix */}
            <div className="lg:col-span-6 p-5 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-[var(--border)] flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono-label text-[11px] text-[var(--ink-muted)]">
                  <span>INTERACTIVE CLASS MATRIX</span>
                  <span className="text-[var(--highlight)]">SELECT 01 TO 12</span>
                </div>
                <div
                  className="grid grid-cols-4 sm:grid-cols-6 gap-1.5"
                  role="group"
                  aria-label="Select a class from 1 to 12"
                >
                  {academicClassDetails.map((cls) => {
                    const active = cls.classNumber === selectedClassNum;
                    const padded = cls.classNumber < 10 ? `0${cls.classNumber}` : `${cls.classNumber}`;
                    return (
                      <button
                        key={cls.slug}
                        type="button"
                        onClick={() => setSelectedClassNum(cls.classNumber)}
                        onMouseEnter={() => setSelectedClassNum(cls.classNumber)}
                        aria-pressed={active}
                        className={cn(
                          "py-3 rounded-[var(--radius-sm)] font-mono-label text-sm font-bold border transition-colors cursor-pointer",
                          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
                          active
                            ? "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]"
                            : "bg-transparent text-[var(--ink)] border-[var(--border)] hover:border-[var(--ink)]"
                        )}
                      >
                        {padded}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Selected Class Readout */}
              <div
                key={activeClass.slug}
                className="border-t border-[var(--border)] pt-6 space-y-4 animate-panel-in"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)]">
                    {activeClass.label}
                  </h2>
                  <span className="font-mono-label text-xs text-[var(--accent)]">
                    {activeClassGroup?.title.toUpperCase()} / {activeClassGroup?.classRange.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                  {activeClass.overview}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <Button
                    href={`/programmes/${activeClass.slug}`}
                    variant="primary"
                    size="sm"
                    rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Open {activeClass.label} Details
                  </Button>
                  <Link
                    href={`/contact?class=${activeClass.slug}`}
                    className="font-mono-label text-xs text-[var(--ink-muted)] hover:text-[var(--accent)] underline underline-offset-4"
                  >
                    ENQUIRE FOR {activeClass.label.toUpperCase()}
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Clean Unobstructed Architectural Image */}
            <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[420px] overflow-hidden bg-[var(--bg-alt)]">
              <Image
                src="/images/classroom-atmosphere.jpg"
                alt="Quiet sunlit academic classroom with clean chalkboard notes and wooden desks"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Deep Graphite Manifesto Band */}
      <section className="bg-[var(--bg-alt)] text-[var(--ink)] border-b border-[var(--border)]">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-8 py-20 sm:py-28">
          <Reveal className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono-label text-xs font-semibold tracking-widest text-[var(--accent)]">
                01 / THE TEACHING HUB MANIFESTO
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.02] tracking-tight text-[var(--ink)]">
                Not maths-only. A complete school-years academic partner.
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-muted)] max-w-2xl">
                {siteData.multiSubjectStatement}
              </p>
              <p className="text-base leading-relaxed text-[var(--ink-muted)] max-w-2xl">
                {siteData.philosophyStatement}
              </p>
              <div className="pt-2">
                <Button
                  href="/about"
                  variant="outline"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  About The Teaching Hub
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)]">
                <Image
                  src="/images/study-desk-editorial.jpg"
                  alt="Open geometry notebook, brass ruler, and textbooks in warm sunlight"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Architectural Horizontal Spotlight Stage Deck */}
      <section className="border-b border-[var(--border)]">
        <div className="mx-auto max-w-[1600px]">
          <div className="px-4 sm:px-8 py-12 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono-label text-xs text-[var(--accent)]">
                02 / ACADEMIC ARCHITECTURE
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[var(--ink)]">
                Four Academic Stages.
              </h2>
            </div>
            <Button
              href="/programmes"
              variant="outline"
              size="sm"
              rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            >
              Full Programmes View
            </Button>
          </div>

          <div className="flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]">
            {programmeGroups.map((group, idx) => {
              const isActive = group.id === activeStageId;
              return (
                <div
                  key={group.id}
                  tabIndex={0}
                  onMouseEnter={() => setActiveStageId(group.id)}
                  onFocus={() => setActiveStageId(group.id)}
                  onClick={() => setActiveStageId(group.id)}
                  className={cn(
                    "p-6 sm:p-8 lg:min-h-[340px] transition-[flex-grow,flex-basis,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex flex-col justify-between gap-6 overflow-hidden focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--accent)]",
                    isActive
                      ? "lg:flex-[3.2] bg-[var(--bg-alt)]"
                      : "lg:flex-[1] bg-[var(--bg)] hover:bg-[var(--surface)]"
                  )}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between font-mono-label text-xs">
                      <span
                        className={cn(
                          "transition-colors duration-300",
                          isActive ? "text-[var(--accent)] font-bold" : "text-[var(--ink-muted)]"
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-[var(--ink-muted)] whitespace-nowrap">
                        {group.classRange}
                      </span>
                    </div>
                    <h3
                      className={cn(
                        "font-display font-bold leading-tight transition-colors duration-300",
                        isActive
                          ? "text-3xl sm:text-4xl text-[var(--ink)]"
                          : "text-2xl text-[var(--ink-muted)]"
                      )}
                    >
                      {group.title}
                    </h3>
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isActive
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0 pointer-events-none"
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-4 pt-2">
                          <p className="text-base leading-relaxed text-[var(--ink)]">
                            {group.summary}
                          </p>
                          <p className="text-xs text-[var(--ink-muted)]">{group.parentNote}</p>
                          <div className="flex flex-wrap gap-2 pt-2">
                            {group.classNumbers.map((num) => (
                              <Link
                                key={num}
                                href={`/programmes/class-${num}`}
                                className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[var(--accent)] text-[var(--accent-ink)] px-3.5 py-2 font-mono-label text-xs font-bold hover:bg-[var(--accent-hover)] transition-colors"
                              >
                                CLASS {num}
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    {!isActive ? (
                      <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                        {group.tagline}
                      </p>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Subjects Matrix on Obsidian */}
      <section className="border-b border-[var(--border)] py-20 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-8 space-y-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono-label text-xs text-[var(--accent)]">
                03 / SUBJECTS MATRIX
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[var(--ink)]">
                Disciplines mapped to school stages.
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-2xl">
                {subjectsDisclaimer}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSubjectFilter("all")}
                  className={cn(
                    "px-3.5 py-2 rounded-[var(--radius-sm)] font-mono-label text-xs border transition-colors cursor-pointer",
                    subjectFilter === "all"
                      ? "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] font-bold"
                      : "border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  )}
                >
                  ALL STAGES
                </button>
                {programmeGroups.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSubjectFilter(g.id)}
                    className={cn(
                      "px-3.5 py-2 rounded-[var(--radius-sm)] font-mono-label text-xs border transition-colors cursor-pointer",
                      subjectFilter === g.id
                        ? "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] font-bold"
                        : "border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    )}
                  >
                    {g.title.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)]">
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

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {filteredSubjects.map((subject, idx) => (
              <div
                key={subject.id}
                className="py-6 grid gap-4 md:grid-cols-12 md:items-center"
              >
                <span className="md:col-span-1 font-mono-label text-xs text-[var(--accent)]">
                  0{idx + 1}
                </span>
                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl font-bold text-[var(--ink)]">
                    {subject.name}
                  </h3>
                  <p className="font-mono-label text-[11px] text-[var(--ink-muted)]">
                    {subject.discipline.toUpperCase()}
                  </p>
                </div>
                <p className="md:col-span-5 text-sm text-[var(--ink-muted)] leading-relaxed">
                  {subject.summary}
                </p>
                <div className="md:col-span-2 md:text-right font-mono-label text-[11px]">
                  <span
                    className={
                      subject.isFounderSpecialty
                        ? "text-[var(--accent)] font-bold"
                        : "text-[var(--ink-muted)]"
                    }
                  >
                    {subject.isFounderSpecialty ? "CONFIRMED" : "PLACEHOLDER"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 50/50 Electric Chartreuse & Obsidian Founder Poster */}
      <section className="border-b border-[var(--border)]">
        <div className="mx-auto max-w-[1600px] grid lg:grid-cols-12">
          <div className="lg:col-span-6 bg-[var(--accent)] text-[var(--accent-ink)] p-8 sm:p-14 lg:p-16 flex flex-col justify-between gap-12">
            <div className="flex items-center justify-between font-mono-label text-xs font-bold">
              <span>04 / OWNER & FOUNDER</span>
              <span>MATHEMATICS EXPERT</span>
            </div>
            <div className="space-y-4">
              <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.94] tracking-tighter">
                {founderData.name}
              </h2>
              <p className="font-display text-xl sm:text-2xl font-medium leading-snug max-w-lg">
                &ldquo;{founderData.statement}&rdquo;
              </p>
            </div>
            <p className="font-mono-label text-[11px] opacity-80">
              THE TEACHING HUB (TTH) / CLASSES 1 TO 12
            </p>
          </div>

          <div className="lg:col-span-6 bg-[var(--bg)] p-8 sm:p-14 lg:p-16 flex flex-col justify-center gap-6">
            <p className="text-base sm:text-lg leading-relaxed text-[var(--ink)]">
              {founderData.biography}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
              {founderData.leadershipNote}
            </p>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)] border-l-2 border-[var(--accent)] pl-4">
              {founderData.multiSubjectClarification}
            </p>
            <div className="pt-2">
              <Button
                href="/founder"
                variant="outline"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Open Founder Profile
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why TTH: Sticky Left Statement + Kinetic Index Rows */}
      <section className="py-20 sm:py-28 border-b border-[var(--border)] bg-[var(--bg-alt)]">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28 space-y-4">
                <p className="font-mono-label text-xs text-[var(--accent)]">
                  05 / WHY THE TEACHING HUB
                </p>
                <h2 className="font-display text-4xl sm:text-5xl font-bold leading-[1.04] tracking-tight text-[var(--ink)]">
                  Built for steady clarity, year after year.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)] max-w-md">
                  No exaggerated claims or rushed shortcuts. Just structured school-level coaching
                  across Classes 1 to 12.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {whyTthStrengths.map((item) => (
                <div
                  key={item.id}
                  className="group py-7 sm:py-9 grid gap-4 sm:grid-cols-12 items-start transition-colors"
                >
                  <span className="sm:col-span-2 font-mono-label text-sm font-bold text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-colors pt-1">
                    {item.number}
                  </span>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)] group-hover:translate-x-1 transition-transform duration-200">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)] max-w-xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Interactive Learning Path Rail + Spotlight */}
      <section className="py-20 sm:py-28 border-b border-[var(--border)] bg-[var(--bg)]">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono-label text-xs text-[var(--accent)]">
                06 / STUDENT LEARNING PATH
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[var(--ink)]">
                How a student progresses at TTH.
              </h2>
            </div>
            <p className="font-mono-label text-xs text-[var(--ink-muted)]">
              HOVER OR SELECT A MILESTONE
            </p>
          </div>

          {/* Interactive Connected Milestone Rail */}
          <div className="space-y-6">
            <div className="relative h-[2px] w-full bg-[var(--border)] overflow-hidden">
              <div
                className="h-full bg-[var(--accent)] transition-all duration-300 ease-out"
                style={{
                  width: `${((activeJourneyIdx + 1) / learningJourneyStages.length) * 100}%`,
                }}
              />
            </div>

            <div
              className="grid grid-cols-2 lg:grid-cols-4 gap-3"
              role="tablist"
              aria-label="Student learning journey stages"
            >
              {learningJourneyStages.map((stage, idx) => {
                const isActive = idx === activeJourneyIdx;
                const isCompleted = idx <= activeJourneyIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveJourneyIdx(idx)}
                    onFocus={() => setActiveJourneyIdx(idx)}
                    onClick={() => setActiveJourneyIdx(idx)}
                    className={cn(
                      "text-left p-4 rounded-[var(--radius-sm)] border transition-colors duration-200 cursor-pointer",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
                      isActive
                        ? "border-[var(--accent)] bg-[var(--bg-alt)]"
                        : "border-[var(--border)] bg-transparent hover:border-white/30"
                    )}
                  >
                    <p
                      className={cn(
                        "font-mono-label text-[11px] font-semibold",
                        isCompleted ? "text-[var(--accent)]" : "text-[var(--ink-muted)]"
                      )}
                    >
                      {stage.step.toUpperCase()}
                    </p>
                    <p
                      className={cn(
                        "font-display text-base sm:text-lg font-bold mt-1",
                        isActive ? "text-[var(--ink)]" : "text-[var(--ink-muted)]"
                      )}
                    >
                      {stage.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Spotlight Readout */}
          <div
            key={activeJourneyStage.id}
            className="grid gap-8 lg:grid-cols-12 lg:items-end rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-12 animate-panel-in"
          >
            <div className="lg:col-span-3">
              <p className="font-display text-6xl sm:text-8xl font-bold leading-none text-[var(--accent)]">
                0{activeJourneyIdx + 1}
              </p>
            </div>
            <div className="lg:col-span-9 space-y-3">
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)]">
                {activeJourneyStage.title}
              </h3>
              <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-muted)] max-w-2xl">
                {activeJourneyStage.description}
              </p>
              <p className="font-mono-label text-xs text-[var(--accent)] pt-2">
                {activeJourneyStage.detail.toUpperCase()}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7.5 Verified Google Maps Reviews */}
      <section className="py-20 sm:py-28 border-b border-[var(--border)] bg-[var(--bg-alt)]">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border)] pb-8">
            <div className="space-y-3">
              <p className="font-mono-label text-xs text-[var(--accent)]">
                07 / VERIFIED GOOGLE MAPS REVIEWS
              </p>
              <div className="flex flex-wrap items-baseline gap-4">
                <h2 className="font-display text-5xl sm:text-6xl font-bold leading-none text-[var(--ink)]">
                  {googleReviewsSummary.rating}
                  <span className="text-2xl text-[var(--ink-muted)] font-normal"> / 5</span>
                </h2>
                <div className="flex items-center gap-1 text-[var(--accent)]" aria-label="4.8 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <span className="font-mono-label text-xs text-[var(--ink-muted)]">
                  {googleReviewsSummary.totalReviews} GOOGLE REVIEWS
                </span>
              </div>
            </div>

            <Button
              href={googleReviewsSummary.mapsUrl}
              external
              variant="outline"
              size="md"
              rightIcon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}
            >
              View All on Google Maps
            </Button>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Featured Spotlight Quote Stage */}
            <div className="lg:col-span-7 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-12 flex flex-col justify-between gap-10">
              <div key={activeReview.id} className="space-y-6 animate-panel-in">
                <div className="flex items-center justify-between gap-4">
                  <div
                    className="flex items-center gap-1 text-[var(--accent)]"
                    aria-label={`${activeReview.rating} out of 5 stars`}
                  >
                    {Array.from({ length: activeReview.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="font-mono-label text-xs text-[var(--ink-muted)]">
                    0{activeReviewIdx + 1} / 0{googleReviews.length}
                  </span>
                </div>

                <blockquote className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-medium leading-[1.3] tracking-tight text-[var(--ink)]">
                  &ldquo;{activeReview.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--accent)] text-[var(--accent-ink)] font-mono-label text-xs font-bold"
                    aria-hidden="true"
                  >
                    {getInitials(activeReview.author)}
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold text-[var(--ink)]">
                      {activeReview.author}
                    </p>
                    <p className="font-mono-label text-[11px] text-[var(--ink-muted)]">
                      VERIFIED GOOGLE REVIEW
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    aria-label="Previous review"
                    onClick={() =>
                      setActiveReviewIdx(
                        (prev) => (prev - 1 + googleReviews.length) % googleReviews.length
                      )
                    }
                    leftIcon={<ChevronLeft className="h-4 w-4" aria-hidden="true" />}
                  >
                    Prev
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    aria-label="Next review"
                    onClick={() =>
                      setActiveReviewIdx((prev) => (prev + 1) % googleReviews.length)
                    }
                    rightIcon={<ChevronRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </div>

            {/* Interactive Reviewer Selector Rail */}
            <div
              className="lg:col-span-5 divide-y divide-[var(--border)] border-y border-[var(--border)] flex flex-col justify-between"
              role="tablist"
              aria-label="Select a student review"
            >
              {googleReviews.map((review, idx) => {
                const isSelected = idx === activeReviewIdx;
                return (
                  <button
                    key={review.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveReviewIdx(idx)}
                    onFocus={() => setActiveReviewIdx(idx)}
                    onClick={() => setActiveReviewIdx(idx)}
                    className={cn(
                      "w-full text-left px-5 py-4 transition-all duration-200 cursor-pointer flex items-center justify-between gap-4",
                      "focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--accent)]",
                      isSelected
                        ? "bg-[var(--surface)] border-l-2 border-l-[var(--accent)]"
                        : "bg-transparent border-l-2 border-l-transparent hover:bg-[var(--surface)]/60"
                    )}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p
                        className={cn(
                          "font-display text-base font-bold transition-colors",
                          isSelected ? "text-[var(--accent)]" : "text-[var(--ink)]"
                        )}
                      >
                        {review.author}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)] truncate">
                        {review.quote}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "font-mono-label text-xs shrink-0",
                        isSelected ? "text-[var(--accent)] font-bold" : "text-[var(--ink-muted)]"
                      )}
                    >
                      {review.rating}.0 ★
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Enquiry + FAQs Band */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-8 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono-label text-xs text-[var(--accent)]">08 / DIRECT ENQUIRY</p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[var(--ink)]">
              Enquire for Classes 1 to 12.
            </h2>
            <EnquiryForm />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono-label text-xs text-[var(--ink-muted)]">COMMON QUESTIONS</p>
            <h2 className="font-display text-3xl font-bold text-[var(--ink)]">
              For students & parents
            </h2>
            <Accordion items={faqsData.filter((f) => f.published)} />
          </div>
        </div>
      </section>
    </div>
  );
}
