import { PageContainer } from "@/components/ui/page-container";
import { Button } from "@/components/ui/button";
import { siteData } from "@/data/site";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <PageContainer size="narrow" className="space-y-6">
        <p className="text-xs font-semibold tracking-wider text-[var(--accent)]">
          {siteData.fullTitle}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
          Page not found
        </h1>
        <p className="text-base text-[var(--ink-muted)] max-w-lg leading-relaxed">
          The page you are looking for does not exist. Return to the homepage or browse our
          Classes 1 to 12 academic programmes.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button href="/" variant="primary" size="md">
            Return Home
          </Button>
          <Button href="/programmes" variant="outline" size="md">
            Explore Programmes
          </Button>
        </div>
      </PageContainer>
    </section>
  );
}
