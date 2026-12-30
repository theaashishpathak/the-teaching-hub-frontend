import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { primaryNavigation } from "@/data/navigation";
import { academicClassDetails } from "@/data/programmes";
import { siteData } from "@/data/site";
import { Button } from "@/components/ui/button";
import { FooterParallaxWordmark } from "@/components/layout/footer-parallax-wordmark";

export function ExperimentalFooter() {
  return (
    <footer className="relative bg-[var(--bg-alt)] text-[var(--ink)] border-t border-[var(--border)] overflow-hidden">
      <FooterParallaxWordmark />
      <div className="relative z-10 mx-auto max-w-[1600px] px-4 sm:px-8 pt-16 sm:pt-20 pb-12 space-y-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end border-b border-[var(--border)] pb-12">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono-label text-xs font-semibold tracking-widest text-[var(--accent)]">
              {siteData.classCoverage.toUpperCase()} / MULTI-SUBJECT COACHING
            </p>
            <p className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-[var(--ink)]">
              Ready to begin at {siteData.brandName}?
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right space-y-4">
            <p className="text-sm text-[var(--ink-muted)]">
              Founded by <strong className="text-[var(--ink)]">{siteData.ownerName}</strong>.
            </p>
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            >
              Start an Enquiry
            </Button>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-mono-label text-xs font-semibold text-[var(--ink-muted)]">
              NAVIGATION
            </h2>
            <ul className="grid grid-cols-2 gap-y-2.5 text-sm font-medium text-[var(--ink)]">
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

          <div className="lg:col-span-8 space-y-3">
            <h2 className="font-mono-label text-xs font-semibold text-[var(--ink-muted)]">
              DIRECT CLASS INDEX (01 TO 12)
            </h2>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {academicClassDetails.map((cls) => (
                <Link
                  key={cls.slug}
                  href={`/programmes/${cls.slug}`}
                  className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono-label text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
                >
                  {cls.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 font-mono-label text-[11px] text-[var(--ink-muted)]">
          <p>
            {siteData.fullTitle.toUpperCase()} / {siteData.contact.phone} / SECTOR 62A, NOIDA
          </p>
          <p className="inline-flex items-center gap-1.5">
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
      </div>
    </footer>
  );
}
