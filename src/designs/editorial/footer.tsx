import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { primaryNavigation } from "@/data/navigation";
import { programmeGroups } from "@/data/programmes";
import { siteData } from "@/data/site";
import { PageContainer } from "@/components/ui/page-container";
import { Button } from "@/components/ui/button";
import { FooterParallaxWordmark } from "@/components/layout/footer-parallax-wordmark";

export function EditorialFooter() {
  return (
    <footer className="relative border-t border-[var(--border-strong)] bg-[var(--surface)] overflow-hidden">
      <FooterParallaxWordmark />
      <PageContainer size="wide" className="relative z-10 pt-16 pb-12 sm:pt-24">
        <div className="pb-14 border-b border-[var(--border)] flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="space-y-2">
            <p className="font-mono-label text-xs tracking-widest text-[var(--accent)]">
              ACADEMIC COACHING / {siteData.classCoverage}
            </p>
            <p className="font-display text-5xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-none text-[var(--ink)]">
              {siteData.brandName}
            </p>
          </div>
          <Button
            href="/contact"
            variant="outline"
            size="lg"
            rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
          >
            Admissions & Class Enquiry
          </Button>
        </div>

        <div className="py-12 grid gap-10 md:grid-cols-12 border-b border-[var(--border)]">
          <div className="md:col-span-5 space-y-3">
            <p className="text-sm leading-relaxed text-[var(--ink-muted)] max-w-md">
              {siteData.introductionBody}
            </p>
            <p className="text-xs font-mono-label text-[var(--ink)]">
              {siteData.ownerRole}: {siteData.ownerName}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-mono-label text-xs text-[var(--ink)]">DIRECTORY</h2>
            <ul className="space-y-2 text-sm">
              {primaryNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-mono-label text-xs text-[var(--ink)]">PROGRAMMES</h2>
            <ul className="divide-y divide-[var(--border)] text-sm">
              {programmeGroups.map((group) => (
                <li key={group.id} className="py-2 flex items-center justify-between">
                  <Link
                    href={`/programmes#${group.id}`}
                    className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                  >
                    {group.indexLabel}. {group.title}
                  </Link>
                  <span className="font-mono-label text-xs text-[var(--ink-muted)]">
                    {group.classRange}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[var(--ink-muted)]">
          <p>
            {siteData.fullTitle} / {siteData.contact.phone} / Khora Colony, Sector 62A, Noida.
          </p>
          <p className="inline-flex items-center gap-1.5 font-mono-label text-[11px]">
            <span>Crafted with</span>
            <Heart
              className="h-3.5 w-3.5 fill-current text-[var(--accent)]"
              aria-label="love"
            />
            <span>by</span>
            <a
              href="https://github.com/aashishpathak"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--ink)] hover:text-[var(--accent)] underline underline-offset-4 transition-colors"
            >
              theaashishpathak
            </a>
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}
