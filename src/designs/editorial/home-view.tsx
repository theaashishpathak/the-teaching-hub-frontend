"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, Minus, Plus, Star } from "lucide-react";
import {
  faqsData,
  founderData,
  learningJourneyStages,
  siteData,
  whyTthStrengths,
} from "@/data/site";
import { googleReviews, googleReviewsSummary } from "@/data/reviews";
import { programmeGroups } from "@/data/programmes";
import { subjectsData, subjectsDisclaimer } from "@/data/subjects";
import type { ProgrammeGroup } from "@/types/content";
import { PageContainer } from "@/components/ui/page-container";
import { Button } from "@/components/ui/button";
import { Accordion } from "@/components/ui/accordion";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export function EditorialHomeView() {
  const [expandedStage, setExpandedStage] = useState<ProgrammeGroup["id"]>("primary");

  return (
    <div>
      {/* 1. Monumental Editorial Monograph Hero */}
      <section className="border-b border-[var(--border)] pt-10 pb-16 sm:pt-16 sm:pb-24">
        <PageContainer size="wide" className="space-y-10 sm:space-y-14">
          <div className="space-y-4 border-b border-[var(--border)] pb-8 sm:pb-12 animate-hero-rise">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono-label text-[11px] tracking-widest text-[var(--accent)]">
              <span>{siteData.fullTitle.toUpperCase()}</span>
              <span>CLASSES 1 TO 12 / ALL ACADEMIC SUBJECTS</span>
            </div>
            <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-normal leading-[0.98] tracking-[-0.03em] text-[var(--ink)] max-w-5xl">
              Where school foundations become{" "}
              <span className="italic text-[var(--accent)]">lasting clarity.</span>
            </h1>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-7">
              <p className="text-base sm:text-lg leading-relaxed text-[var(--ink)]">
                {siteData.introductionBody}
              </p>
              <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)] text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="font-mono-label text-xs text-[var(--ink-muted)]">COVERAGE</dt>
                  <dd className="font-medium text-[var(--ink)]">{siteData.classCoverage}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="font-mono-label text-xs text-[var(--ink-muted)]">SCOPE</dt>
                  <dd className="font-medium text-[var(--ink)]">Multi-Subject Coaching</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="font-mono-label text-xs text-[var(--ink-muted)]">FOUNDER</dt>
                  <dd className="font-medium text-[var(--ink)]">{siteData.ownerName}</dd>
                </div>
              </dl>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  href="/programmes"
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Explore Programmes
                </Button>
                <Button
                  href="/contact"
                  variant="outline"
                  size="lg"
                  rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Enquire
                </Button>
              </div>
            </div>

            <div className="lg:col-span-8">
              <figure>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-alt)]">
                  <Image
                    src="/images/study-desk-editorial.jpg"
                    alt="Warm morning light over an open academic notebook, brass ruler, and textbooks"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3 flex flex-wrap justify-between gap-2 font-mono-label text-[11px] text-[var(--ink-muted)]">
                  <span>FIG. 01 / STRUCTURED STUDY ENVIRONMENT</span>
                  <span>ILLUSTRATIVE EDUCATIONAL PHOTOGRAPHY</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 2. Sticky Editorial Rail: Institution & Why TTH */}
      <section className="py-20 sm:py-28 border-b border-[var(--border)] bg-[var(--surface)]">
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28 space-y-5">
                <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
                  CHAPTER I / THE INSTITUTION
                </p>
                <h2 className="font-display text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight text-[var(--ink)]">
                  Built for steady comprehension, not shortcuts.
                </h2>
                <p className="text-base leading-relaxed text-[var(--ink-muted)] max-w-md">
                  {siteData.multiSubjectStatement}
                </p>
                <div className="pt-2">
                  <Button
                    href="/about"
                    variant="link"
                    rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Read the full overview
                  </Button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-12 lg:border-l lg:border-[var(--border)] space-y-12">
              <p className="font-display text-2xl sm:text-3xl leading-[1.35] text-[var(--ink)]">
                {siteData.philosophyStatement}
              </p>

              <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
                {whyTthStrengths.map((item) => (
                  <div key={item.id} className="py-7 grid gap-3 sm:grid-cols-12">
                    <span className="sm:col-span-2 font-mono-label text-xs text-[var(--accent)] pt-1">
                      {item.number}
                    </span>
                    <div className="sm:col-span-10 space-y-2">
                      <h3 className="font-display text-2xl font-medium text-[var(--ink)]">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 3. Interactive Giant-Type Programme Folio */}
      <section className="py-20 sm:py-28 border-b border-[var(--border)]">
        <PageContainer size="wide" className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="space-y-2">
              <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
                CHAPTER II / ACADEMIC PROGRAMMES
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-[var(--ink)]">
                Four stages, twelve school years.
              </h2>
            </div>
            <Button
              href="/programmes"
              variant="outline"
              size="md"
              rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            >
              All 12 Class Pages
            </Button>
          </div>

          <div className="divide-y divide-[var(--border-strong)]/25 border-y border-[var(--border-strong)]/25">
            {programmeGroups.map((group) => {
              const isOpen = expandedStage === group.id;
              return (
                <div key={group.id} className="py-6 sm:py-8">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedStage(group.id)}
                    className="w-full flex items-baseline justify-between gap-6 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-8">
                      <span className="font-mono-label text-xs sm:text-sm text-[var(--accent)] w-6">
                        {group.indexLabel}
                      </span>
                      <span className="font-display text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[var(--ink)] group-hover:italic transition-all">
                        {group.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="hidden sm:inline font-mono-label text-xs text-[var(--ink-muted)]">
                        {group.classRange.toUpperCase()}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--ink)]">
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </span>
                    </div>
                  </button>

                  {isOpen ? (
                    <div className="pt-6 pl-0 sm:pl-14 grid gap-8 lg:grid-cols-12">
                      <div className="lg:col-span-6 space-y-3">
                        <p className="font-display text-xl italic text-[var(--accent)]">
                          {group.tagline}
                        </p>
                        <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                          {group.summary}
                        </p>
                        <p className="text-xs text-[var(--ink-muted)]">{group.parentNote}</p>
                      </div>
                      <div className="lg:col-span-6 flex flex-wrap content-start gap-2.5">
                        {group.classNumbers.map((num) => (
                          <Link
                            key={num}
                            href={`/programmes/class-${num}`}
                            className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-strong)]/40 bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--ink-inverse)] transition-colors"
                          >
                            Class {num}
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* 4. Full-Bleed Architectural Interlude */}
      <section className="relative border-b border-[var(--border)]">
        <div className="relative h-[46vh] sm:h-[62vh] w-full overflow-hidden bg-[var(--surface-strong)]">
          <Image
            src="/images/classroom-atmosphere.jpg"
            alt="Quiet sunlit classroom with geometric diagrams on chalkboard and wooden desks"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 pb-8 sm:pb-12">
            <PageContainer size="wide">
              <div className="max-w-xl rounded-[var(--radius-md)] bg-[var(--bg)] p-6 sm:p-8 border border-[var(--border)] space-y-2">
                <p className="font-mono-label text-[11px] tracking-widest text-[var(--accent)]">
                  THE LEARNING ENVIRONMENT
                </p>
                <p className="font-display text-2xl sm:text-3xl leading-snug text-[var(--ink)]">
                  A calm, structured academic atmosphere designed for deep concentration.
                </p>
              </div>
            </PageContainer>
          </div>
        </div>
      </section>

      {/* 5. Subjects Monograph Split */}
      <section className="py-20 sm:py-28 border-b border-[var(--border)] bg-[var(--surface)]">
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
                CHAPTER III / DISCIPLINES
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-normal leading-[1.08] text-[var(--ink)]">
                Breadth across school subjects.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                {subjectsDisclaimer}
              </p>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)]">
                <Image
                  src="/images/subjects-study-table.jpg"
                  alt="Study table arranged with Mathematics, Science, and Literature books"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <Button
                href="/subjects"
                variant="outline"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Open Subjects Directory
              </Button>
            </div>

            <div className="lg:col-span-7 lg:pl-8 divide-y divide-[var(--border)] border-y border-[var(--border)] self-start">
              {subjectsData.map((subject, idx) => (
                <div key={subject.id} className="py-6 grid gap-3 sm:grid-cols-12">
                  <span className="sm:col-span-1 font-mono-label text-xs text-[var(--accent)] pt-1">
                    0{idx + 1}
                  </span>
                  <div className="sm:col-span-11 space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-medium text-[var(--ink)]">
                        {subject.name}
                      </h3>
                      <span className="font-mono-label text-[11px] text-[var(--ink-muted)]">
                        {subject.isFounderSpecialty ? "CONFIRMED SPECIALTY" : "PLACEHOLDER"}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                      {subject.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 6. Founder Spread: Carbon Black & Venetian Oxblood */}
      <section className="py-24 sm:py-32 bg-[var(--surface-strong)] text-[var(--ink-inverse)]">
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono-label text-xs tracking-widest text-[#d8897e]">
                CHAPTER IV / FOUNDER & LEADERSHIP
              </p>
              <h2 className="font-display text-5xl sm:text-6xl font-normal leading-[1.02] text-white">
                {founderData.name}
              </h2>
              <p className="font-mono-label text-xs text-white/60">
                {founderData.role.toUpperCase()} / SPECIALTY:{" "}
                {founderData.expertise.join(", ").toUpperCase()}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-7">
              <blockquote className="font-display italic text-3xl sm:text-4xl font-normal leading-[1.2] text-white">
                &ldquo;{founderData.statement}&rdquo;
              </blockquote>
              <div className="grid gap-6 sm:grid-cols-2 pt-2 text-sm sm:text-base leading-relaxed text-white/75">
                <p>{founderData.biography}</p>
                <p>{founderData.multiSubjectClarification}</p>
              </div>
              <div className="pt-2">
                <Button
                  href="/founder"
                  variant="inverse"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Read Founder Profile
                </Button>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 7. Learning Journey Progression */}
      <section className="py-20 sm:py-28 border-b border-[var(--border)]">
        <PageContainer size="wide" className="space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
              CHAPTER V / THE LEARNING PATH
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-normal text-[var(--ink)]">
              From first enquiry to steady school confidence.
            </h2>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 border-t border-[var(--border)] pt-10">
            {learningJourneyStages.map((stage) => (
              <div key={stage.id} className="space-y-3">
                <p className="font-mono-label text-xs text-[var(--accent)]">{stage.step}</p>
                <h3 className="font-display text-2xl font-medium text-[var(--ink)]">
                  {stage.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* 7.5 Verified Google Maps Reviews */}
      <section className="py-20 sm:py-28 border-b border-[var(--border)] bg-[var(--bg)]">
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-6">
              <div className="lg:sticky lg:top-28 space-y-5">
                <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
                  GOOGLE MAPS REVIEWS
                </p>
                <div className="space-y-2">
                  <p className="font-display text-6xl sm:text-7xl font-normal leading-none text-[var(--ink)]">
                    {googleReviewsSummary.rating}
                    <span className="text-2xl text-[var(--ink-muted)]"> / 5</span>
                  </p>
                  <div className="flex items-center gap-1 text-[var(--accent)]" aria-label="4.8 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-sm text-[var(--ink-muted)]">
                    Based on {googleReviewsSummary.totalReviews} public reviews on Google Maps.
                  </p>
                </div>
                <Button
                  href={googleReviewsSummary.mapsUrl}
                  external
                  variant="outline"
                  size="md"
                  rightIcon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}
                >
                  View on Google Maps
                </Button>
              </div>
            </div>

            <div className="lg:col-span-8 lg:pl-10 lg:border-l lg:border-[var(--border)] divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {googleReviews.map((review) => (
                <article key={review.id} className="py-7 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display text-xl font-medium text-[var(--ink)]">
                      {review.author}
                    </p>
                    <div className="flex items-center gap-1 text-[var(--accent)]" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </article>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 8. Enquiry & Parent Questions */}
      <section className="py-20 sm:py-28 bg-[var(--surface)]">
        <PageContainer size="wide">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
                QUESTIONS
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-[var(--ink)]">
                Clarity for parents and students.
              </h2>
              <Accordion items={faqsData.filter((f) => f.published)} />
            </div>

            <div className="lg:col-span-7 lg:pl-10 space-y-6">
              <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
                ADMISSIONS ENQUIRY
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-[var(--ink)]">
                Begin a conversation with TTH.
              </h2>
              <EnquiryForm />
            </div>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
