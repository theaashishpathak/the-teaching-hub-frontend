import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type PageContainerProps = {
  children: ReactNode;
  as?: ElementType;
  size?: "narrow" | "default" | "wide";
  className?: string;
};

const widthMap = {
  narrow: "max-w-4xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
};

export function PageContainer({
  children,
  as: Component = "div",
  size = "default",
  className,
}: PageContainerProps) {
  return (
    <Component className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", widthMap[size], className)}>
      {children}
    </Component>
  );
}
