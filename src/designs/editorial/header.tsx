"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { primaryNavigation } from "@/data/navigation";
import { siteData } from "@/data/site";
import { cn } from "@/lib/utils";
import { PageContainer } from "@/components/ui/page-container";
import { Button } from "@/components/ui/button";

export function EditorialHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg)]/95 backdrop-blur-sm border-b border-[var(--border)]">
      <PageContainer size="wide" className="h-20 grid grid-cols-12 items-center gap-4">
        {/* Left Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex col-span-5 items-center gap-6"
        >
          {primaryNavigation.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-sm transition-colors",
                  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]",
                  active
                    ? "text-[var(--ink)] font-semibold after:absolute after:inset-x-0 after:-bottom-1 after:h-[1.5px] after:bg-[var(--accent)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Centered Literary Masthead */}
        <div className="col-span-6 xl:col-span-3 xl:text-center">
          <Link
            href="/"
            className="inline-flex flex-col xl:items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            <span className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight leading-none text-[var(--ink)]">
              {siteData.brandName}
            </span>
            <span className="font-mono-label text-[10px] tracking-widest text-[var(--accent)] mt-1">
              {siteData.shortName} / CLASSES 1 TO 12
            </span>
          </Link>
        </div>

        {/* Right CTA & Mobile Menu */}
        <div className="col-span-6 xl:col-span-4 flex items-center justify-end gap-3">
          <div className="hidden md:block">
            <Button
              href="/contact"
              variant="primary"
              size="sm"
              rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            >
              Enquire
            </Button>
          </div>
          <div className="xl:hidden">
            <Button
              variant="outline"
              size="sm"
              aria-expanded={mobileOpen}
              aria-controls="editorial-mobile-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              leftIcon={mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            >
              <span className="hidden sm:inline">{mobileOpen ? "Close" : "Menu"}</span>
            </Button>
          </div>
        </div>
      </PageContainer>

      {mobileOpen ? (
        <div
          id="editorial-mobile-drawer"
          className="xl:hidden border-t border-[var(--border)] bg-[var(--surface)]"
        >
          <PageContainer className="py-6 space-y-5">
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col divide-y divide-[var(--border)]"
            >
              {primaryNavigation.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "py-3.5 font-display text-2xl",
                      active ? "text-[var(--accent)] italic" : "text-[var(--ink)]"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <Button
              href="/contact"
              variant="primary"
              size="md"
              fullWidth
              onClick={() => setMobileOpen(false)}
              rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            >
              Enquire About Classes
            </Button>
          </PageContainer>
        </div>
      ) : null}
    </header>
  );
}
