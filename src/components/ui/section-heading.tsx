import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  description?: string;
  contextLabel?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
};

export function SectionHeading({
  title,
  description,
  contextLabel,
  as = "h2",
  align = "left",
  action,
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;
  const titleSizes = {
    h1: "text-3xl sm:text-4xl lg:text-5xl leading-[1.12] tracking-tight",
    h2: "text-2xl sm:text-3xl leading-[1.2] tracking-tight",
    h3: "text-xl sm:text-2xl leading-[1.25]",
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className={cn("space-y-2.5", align === "center" ? "max-w-2xl" : "max-w-2xl")}>
        {contextLabel ? (
          <p className="text-sm font-medium text-[var(--accent)]">{contextLabel}</p>
        ) : null}
        <HeadingTag className={cn("font-display font-semibold text-[var(--ink)]", titleSizes[as])}>
          {title}
        </HeadingTag>
        {description ? (
          <p className="text-base leading-relaxed text-[var(--ink-muted)]">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
