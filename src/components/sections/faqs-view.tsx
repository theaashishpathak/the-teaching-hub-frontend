"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useDesign } from "@/context/DesignContext";
import { faqsData, siteData } from "@/data/site";
import { cn } from "@/lib/utils";
import { PageContainer } from "@/components/ui/page-container";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export function FaqsView() {
  const { direction } = useDesign();
  const isEditorial = direction === "editorial";

  return (
    <div>
      <section className="bg-[var(--bg)] py-14 sm:py-24 border-b border-[var(--border)]">
        <PageContainer size="wide" className="space-y-4">
          <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
            PARENT & STUDENT GUIDE
          </p>
          <h1
            className={cn(
              "font-display leading-[1.02] text-[var(--ink)] max-w-4xl",
              isEditorial
                ? "text-5xl sm:text-6xl font-normal"
                : "text-5xl sm:text-7xl font-bold tracking-[-0.04em]",
            )}
          >
            Frequently asked questions.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-muted)] max-w-2xl">
            Clear answers about Classes 1 to 12, subject coverage, founder
            leadership, and enquiries at {siteData.fullTitle}.
          </p>
        </PageContainer>
      </section>

      <section className="bg-[var(--bg-alt)] py-16 sm:py-24 border-b border-[var(--border)]">
        <PageContainer size="default" className="space-y-8">
          <Accordion items={faqsData.filter((item) => item.published)} />
        </PageContainer>
      </section>

      <section className="bg-[var(--bg)] py-16 sm:py-24">
        <PageContainer size="wide">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="font-mono-label text-xs text-[var(--accent)]">
                STILL HAVE QUESTIONS?
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
                Speak directly with The Teaching Hub.
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-muted)]">
                Reach out to confirm class-wise subjects, timings, or admission
                steps.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                rightIcon={
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                }
              >
                Contact Us
              </Button>
              <Button
                href="/programmes"
                variant="outline"
                size="lg"
                rightIcon={
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                }
              >
                Explore Programmes
              </Button>
            </div>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
