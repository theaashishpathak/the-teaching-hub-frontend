"use client";

import { useDesign } from "@/context/DesignContext";
import { siteData } from "@/data/site";
import { cn } from "@/lib/utils";
import { PageContainer } from "@/components/ui/page-container";
import { ContactChannels } from "@/components/contact/contact-channels";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export function ContactView({ initialClassSlug = "" }: { initialClassSlug?: string }) {
  const { direction } = useDesign();
  const isEditorial = direction === "editorial";

  return (
    <div>
      <section className="bg-[var(--bg)] py-14 sm:py-24 border-b border-[var(--border)]">
        <PageContainer size="wide" className="space-y-4">
          <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
            ADMISSIONS & CONTACT
          </p>
          <h1
            className={cn(
              "font-display leading-[1.02] text-[var(--ink)] max-w-4xl",
              isEditorial
                ? "text-5xl sm:text-6xl font-normal"
                : "text-5xl sm:text-7xl font-bold tracking-[-0.04em]"
            )}
          >
            Connect with {siteData.brandName}.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-muted)] max-w-2xl">
            Enquire about Classes 1 to 12, subject availability, batch schedules, or board
            alignment. Call, visit the centre, or send your details below.
          </p>
        </PageContainer>
      </section>

      <section className="bg-[var(--bg-alt)] py-16 sm:py-24">
        <PageContainer size="wide">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono-label text-xs text-[var(--accent)]">ENQUIRY FORM</p>
              <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
                Send a class enquiry
              </h2>
              <EnquiryForm initialClassSlug={initialClassSlug} />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="font-mono-label text-xs text-[var(--ink-muted)]">INSTITUTE RECORD</p>
              <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
                Direct channels
              </h2>
              <ContactChannels />
            </div>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
