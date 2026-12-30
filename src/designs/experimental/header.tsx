"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { primaryNavigation } from "@/data/navigation";
import { siteData } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function ExperimentalHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg)]/92 backdrop-blur-md border-b border-[var(--border)]">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Logo Area: The Teaching Hub Only */}
        <Link
          href="/"
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink)] hover:text-[var(--accent)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {siteData.brandName}
        </Link>

        {/* Minimalist Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-2"
        >
          {primaryNavigation.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3.5 py-1.5 rounded-[var(--radius-sm)] text-sm transition-all duration-200",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
                  active
                    ? "bg-[var(--accent)]/14 text-[var(--accent)] font-medium"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-white/[0.04]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Primary Action & Mobile Menu */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <Button
              href="/contact"
              variant="primary"
              size="sm"
              className="px-4"
              rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            >
              Enquire
            </Button>
          </div>

          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              aria-expanded={mobileOpen}
              aria-controls="experimental-mobile-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="text-[var(--ink)] hover:bg-white/10"
              leftIcon={mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            >
              <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Clean Mobile Drawer */}
      {mobileOpen ? (
        <div
          id="experimental-mobile-drawer"
          className="lg:hidden border-t border-[var(--border)] bg-[var(--bg)]"
        >
          <div className="mx-auto max-w-[1600px] px-4 sm:px-8 py-6 space-y-6">
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
              {primaryNavigation.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between py-3.5 font-display text-xl font-medium transition-colors",
                      active
                        ? "border-l-2 border-[var(--accent)] pl-3 text-[var(--accent)]"
                        : "text-[var(--ink)] hover:text-[var(--accent)]"
                    )}
                  >
                    <span>{item.label}</span>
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
              Enquire
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
