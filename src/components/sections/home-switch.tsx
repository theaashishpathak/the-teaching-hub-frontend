"use client";

import { useDesign } from "@/context/DesignContext";
import { EditorialHomeView } from "@/designs/editorial/home-view";
import { ExperimentalHomeView } from "@/designs/experimental/home-view";

export function HomeSwitch() {
  const { direction } = useDesign();
  return direction === "editorial" ? <EditorialHomeView /> : <ExperimentalHomeView />;
}
