"use client";

import type { ReactNode } from "react";
import { useDesign } from "@/context/DesignContext";
import { EditorialHeader } from "@/designs/editorial/header";
import { EditorialFooter } from "@/designs/editorial/footer";
import { ExperimentalHeader } from "@/designs/experimental/header";
import { ExperimentalFooter } from "@/designs/experimental/footer";
import { DesignSwitcher } from "@/components/navigation/design-switcher";
import { ScrollProgress } from "@/components/layout/scroll-progress";

export function SiteShell({ children }: { children: ReactNode }) {
  const { direction } = useDesign();

  return (
    <>
      <ScrollProgress />
      {direction === "editorial" ? <EditorialHeader /> : <ExperimentalHeader />}
      <main className="flex-1">{children}</main>
      {direction === "editorial" ? <EditorialFooter /> : <ExperimentalFooter />}
      <DesignSwitcher floating />
    </>
  );
}
