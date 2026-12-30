"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Compass, Phone, Plus, Minus } from "lucide-react";
import { useDesign } from "@/context/DesignContext";
import { founderData, siteData } from "@/data/site";
import { cn, hasConfirmedContact } from "@/lib/utils";
import { PageContainer } from "@/components/ui/page-container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

const teachingAxioms = [
  {
    id: "first-principles",
    code: "AXIOM 01",
    label: "First Principles",
    title: "Understand the why before memorizing the how.",
    studentImpact:
      "Rooted in ER. Nitin Chauhan's Mathematics background, every topic is broken down into clear, logical building blocks so students never feel lost when problems change shape.",
    parentTakeaway:
      "Builds genuine subject confidence instead of fragile rote memorization.",
  },
  {
    id: "continuity",
    code: "AXIOM 02",
    label: "School Continuity",
    title: "One structured standard from Class 1 to Class 12.",
    studentImpact:
      "Rather than treating each school year in isolation, TTH is organized across Primary, Middle, Secondary, and Senior Secondary stages so habits compound year after year.",
    parentTakeaway:
      "A single trusted academic environment that grows alongside the student.",
  },
  {
    id: "multi-subject",
    code: "AXIOM 03",
    label: "Beyond One Subject",
    title: "Mathematical rigor applied to a multi-subject centre.",
    studentImpact:
      "While Mathematics is the founder's personal specialty, The Teaching Hub is designed to support learners across academic subjects with the same calm discipline and clarity.",
    parentTakeaway:
      "Comprehensive school-level academic support under one roof.",
  },
];

const founderQuestions = [
  {
    id: "why-1-to-12",
    q: "Why is The Teaching Hub structured for Classes 1 to 12 rather than only senior classes?",
    a: "Strong habits in reading, reasoning, and problem-solving begin in the primary and middle school years. Structuring TTH from Class 1 to Class 12 ensures students build steady fundamentals early rather than rushing to fix gaps right before board exams.",
  },
  {
    id: "maths-influence",
    q: "How does ER. Nitin Chauhan's Mathematics expertise shape a multi-subject institute?",
    a: "Mathematics trains structured thinking, patience with difficult concepts, and step-by-step clarity. That same disciplined approach anchors how The Teaching Hub approaches academic coaching across subjects.",
  },
  {
    id: "first-visit",
    q: "What happens when a parent or student first connects with TTH?",
    a: "Every enquiry starts with a straightforward conversation about the student's current class, subject needs, and batch availability so families have clear expectations before joining.",
  },
  {
    id: "credentials",
    q: "Where are verified qualifications and years of experience listed?",
    a: "In keeping with TTH's commitment to factual accuracy, formal academic credentials and teaching history are kept in clearly marked placeholders below and will be published once supplied directly by ER. Nitin Chauhan.",
  },
];

export function FounderView() {
  const { direction } = useDesign();
  const isEditorial = direction === "editorial";
  const [activeAxiomIdx, setActiveAxiomIdx] = useState(0);
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(founderQuestions[0].id);

  const activeAxiom = teachingAxioms[activeAxiomIdx] ?? teachingAxioms[0];

  return (
    <div>
      {/* ACT 1: Monumental Typographic Opening + Mathematical Coordinate Canvas */}
      <section className="relative overflow-hidden bg-[var(--bg)] border-b border-[var(--border)] pt-14 pb-20 sm:pt-20 sm:pb-28">
        {/* Subtle Mathematical Geometry Background Motif */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-full w-full max-w-3xl opacity-[0.06] text-[var(--ink)]"
          viewBox="0 0 800 600"
          fill="none"
        >
          <line x1="120" y1="0" x2="120" y2="600" stroke="currentColor" strokeWidth="1" />
          <line x1="0" y1="420" x2="800" y2="420" stroke="currentColor" strokeWidth="1" />
          <circle cx="520" cy="260" r="210" stroke="currentColor" strokeWidth="1" />
          <circle cx="520" cy="260" r="130" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <line x1="120" y1="420" x2="730" y2="110" stroke="currentColor" strokeWidth="1" />
        </svg>

        <PageContainer size="wide" className="relative space-y-12 sm:space-y-16">
          {/* Monumental Name Header */}
          <div className="space-y-4 border-b border-[var(--border)] pb-10 animate-hero-rise">
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono-label text-xs tracking-widest">
              <span className="text-[var(--accent)]">
                {founderData.role.toUpperCase()} / {siteData.fullTitle.toUpperCase()}
              </span>
              <span className="text-[var(--ink-muted)]">MATHEMATICS EXPERT</span>
            </div>
            <h1
              className={cn(
                "font-display leading-[0.94] text-[var(--ink)]",
                isEditorial
                  ? "text-6xl sm:text-7xl lg:text-[6.5rem] font-normal tracking-[-0.03em]"
                  : "text-6xl sm:text-7xl lg:text-[6.75rem] font-bold tracking-[-0.045em]"
              )}
            >
              ER. Nitin{" "}
              <span className={isEditorial ? "italic text-[var(--accent)]" : "text-[var(--accent)]"}>
                Chauhan
              </span>
            </h1>
          </div>

          {/* Asymmetric Portrait Frame + Manifesto Statement */}
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Editorial Studio Portrait */}
            <div className="lg:col-span-5">
              <figure className="space-y-3">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)]">
                  <Image
                    src={founderData.portraitUrl ?? "/images/founder-nitin-chauhan.jpg"}
                    alt={`Portrait of ${founderData.name}, ${founderData.role} of ${siteData.brandName}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-4 font-mono-label text-[11px] text-[var(--ink-muted)]">
                  <span>{founderData.name.toUpperCase()}</span>
                  <span className="text-[var(--accent)]">OWNER & FOUNDER</span>
                </figcaption>
              </figure>
            </div>

            {/* Founder Manifesto & Intro */}
            <div className="lg:col-span-7 space-y-7">
              <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
                FOUNDING PRINCIPLE
              </p>
              <blockquote
                className={cn(
                  "font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.18] text-[var(--ink)]",
                  isEditorial ? "italic font-normal" : "font-bold tracking-tight"
                )}
              >
                &ldquo;{founderData.statement}&rdquo;
              </blockquote>
              <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-muted)] max-w-2xl">
                {founderData.biography} {founderData.leadershipNote}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Connect with TTH
                </Button>
                <Button
                  href="/programmes"
                  variant="outline"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Explore Classes 1 to 12
                </Button>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* ACT 2: Interactive Teaching Axioms ("The Mathematician's Lens") */}
      <section className="bg-[var(--bg-alt)] py-20 sm:py-28 border-b border-[var(--border)]">
        <PageContainer size="wide" className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
                THE MATHEMATICIAN&apos;S LENS
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-tight text-[var(--ink)]">
                Three axioms guiding The Teaching Hub.
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 font-mono-label text-xs text-[var(--ink-muted)]">
              <Compass className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              HOVER OR SELECT AN AXIOM
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Axiom Selector */}
            <div
              className="lg:col-span-5 divide-y divide-[var(--border)] border-y border-[var(--border)] flex flex-col justify-between"
              role="tablist"
              aria-label="Founder teaching axioms"
            >
              {teachingAxioms.map((axiom, idx) => {
                const isSelected = idx === activeAxiomIdx;
                return (
                  <button
                    key={axiom.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveAxiomIdx(idx)}
                    onFocus={() => setActiveAxiomIdx(idx)}
                    onClick={() => setActiveAxiomIdx(idx)}
                    className={cn(
                      "w-full text-left px-5 py-6 transition-all duration-200 cursor-pointer space-y-1.5",
                      "focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--accent)]",
                      isSelected
                        ? "bg-[var(--surface)] border-l-2 border-l-[var(--accent)]"
                        : "bg-transparent border-l-2 border-l-transparent hover:bg-[var(--surface)]/50"
                    )}
                  >
                    <p
                      className={cn(
                        "font-mono-label text-xs font-semibold",
                        isSelected ? "text-[var(--accent)]" : "text-[var(--ink-muted)]"
                      )}
                    >
                      {axiom.code}
                    </p>
                    <p
                      className={cn(
                        "font-display text-2xl font-semibold transition-colors",
                        isSelected ? "text-[var(--ink)]" : "text-[var(--ink-muted)]"
                      )}
                    >
                      {axiom.label}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Active Axiom Stage */}
            <div className="lg:col-span-7 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-12 flex flex-col justify-between gap-8">
              <div key={activeAxiom.id} className="space-y-4 animate-panel-in">
                <p className="font-mono-label text-xs text-[var(--accent)]">
                  {activeAxiom.code} / {activeAxiom.label.toUpperCase()}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold leading-snug text-[var(--ink)]">
                  {activeAxiom.title}
                </h3>
                <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-muted)]">
                  {activeAxiom.studentImpact}
                </p>
              </div>

              <div className="border-t border-[var(--border)] pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="font-mono-label text-xs text-[var(--ink-muted)]">
                  FOR PARENTS
                </span>
                <p className="text-sm font-medium text-[var(--ink)]">
                  {activeAxiom.parentTakeaway}
                </p>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* ACT 3: Editorial Visual Storytelling - Mathematics Roots, Multi-Subject Institution */}
      <section className="bg-[var(--bg)] py-20 sm:py-28 border-b border-[var(--border)]">
        <PageContainer size="wide">
          <Reveal className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
                EXPERTISE & INSTITUTIONAL SCOPE
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.08] text-[var(--ink)]">
                Anchored in Mathematics. Built for every school subject.
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-muted)]">
                {founderData.multiSubjectClarification}
              </p>

              <div className="grid gap-6 sm:grid-cols-2 pt-4 border-t border-[var(--border)]">
                <div className="space-y-1.5">
                  <p className="font-mono-label text-xs text-[var(--accent)]">FOUNDER SPECIALTY</p>
                  <p className="font-display text-2xl font-semibold text-[var(--ink)]">
                    Mathematics
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                    Analytical depth, logical step-by-step instruction, and conceptual rigor.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="font-mono-label text-xs text-[var(--accent)]">INSTITUTE COVERAGE</p>
                  <p className="font-display text-2xl font-semibold text-[var(--ink)]">
                    Classes 1 to 12
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                    Multi-subject academic coaching spanning Primary through Senior Secondary.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="space-y-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)]">
                  <Image
                    src="/images/study-desk-editorial.jpg"
                    alt="Open geometry and mathematics notebook with ruler and textbooks in natural window light"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between font-mono-label text-[11px] text-[var(--ink-muted)]">
                  <span>ANALYTICAL CLARITY & STRUCTURED STUDY</span>
                  <span>ILLUSTRATIVE PHOTOGRAPHY</span>
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </PageContainer>
      </section>

      {/* ACT 4: In Conversation - Founder Perspective Q&A */}
      <section className="bg-[var(--bg-alt)] py-20 sm:py-28 border-b border-[var(--border)]">
        <PageContainer size="wide">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-4">
              <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
                FOUNDER PERSPECTIVE
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-[var(--ink)]">
                Questions families ask about leadership at TTH.
              </h2>
              <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                Straightforward answers reflecting verified information about ER. Nitin Chauhan
                and The Teaching Hub.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {founderQuestions.map((item) => {
                const isOpen = openQuestionId === item.id;
                return (
                  <div key={item.id} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenQuestionId(isOpen ? null : item.id)}
                      className="w-full flex items-start justify-between gap-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                    >
                      <span className="font-display text-xl sm:text-2xl font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        {item.q}
                      </span>
                      <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--ink)]">
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="pt-4 pr-10 text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* ACT 5: Verified Record & Direct Invitation */}
      <section className="bg-[var(--bg)] py-20 sm:py-28">
        <PageContainer size="wide" className="space-y-16">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
                VERIFIED RECORD
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
                Founder & Institute Details
              </h2>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                Only verified facts are published here. Pending fields remain transparently marked
                until confirmed directly by the owner.
              </p>
            </div>

            <dl className="lg:col-span-7 divide-y divide-[var(--border)] border-y border-[var(--border)] text-sm sm:text-base">
              <div className="py-4 grid gap-2 sm:grid-cols-12">
                <dt className="sm:col-span-4 font-mono-label text-xs text-[var(--accent)]">
                  FOUNDER & ROLE
                </dt>
                <dd className="sm:col-span-8 text-[var(--ink)] font-medium">
                  {founderData.name} ({founderData.role})
                </dd>
              </div>
              <div className="py-4 grid gap-2 sm:grid-cols-12">
                <dt className="sm:col-span-4 font-mono-label text-xs text-[var(--accent)]">
                  EXPERTISE
                </dt>
                <dd className="sm:col-span-8 text-[var(--ink)]">
                  {founderData.expertise.join(", ")}
                </dd>
              </div>
              <div className="py-4 grid gap-2 sm:grid-cols-12">
                <dt className="sm:col-span-4 font-mono-label text-xs text-[var(--accent)]">
                  QUALIFICATIONS
                </dt>
                <dd className="sm:col-span-8 text-[var(--ink-muted)]">
                  {founderData.qualificationsStatus}
                </dd>
              </div>
              <div className="py-4 grid gap-2 sm:grid-cols-12">
                <dt className="sm:col-span-4 font-mono-label text-xs text-[var(--accent)]">
                  EXPERIENCE
                </dt>
                <dd className="sm:col-span-8 text-[var(--ink-muted)]">
                  {founderData.experienceStatus}
                </dd>
              </div>
              <div className="py-4 grid gap-2 sm:grid-cols-12">
                <dt className="sm:col-span-4 font-mono-label text-xs text-[var(--accent)]">
                  CENTRE LOCATION
                </dt>
                <dd className="sm:col-span-8 text-[var(--ink-muted)]">
                  {siteData.contact.address}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="font-mono-label text-xs text-[var(--accent)]">
                VISIT OR ENQUIRE
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
                Discuss your child&apos;s class level with The Teaching Hub.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              >
                Send an Enquiry
              </Button>
              {hasConfirmedContact(siteData.contact.phone) ? (
                <Button
                  href={`tel:${siteData.contact.phone}`}
                  external
                  variant="outline"
                  size="lg"
                  leftIcon={<Phone className="h-4 w-4" aria-hidden="true" />}
                >
                  Call TTH
                </Button>
              ) : null}
            </div>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
