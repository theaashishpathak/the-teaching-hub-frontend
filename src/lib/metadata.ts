import type { Metadata } from "next";
import { siteData } from "@/data/site";

export function createPageMetadata(title: string, description?: string): Metadata {
  return {
    title: `${title} | ${siteData.brandName} (${siteData.shortName})`,
    description:
      description ??
      `${siteData.brandName} (${siteData.shortName}) provides structured academic coaching for ${siteData.classCoverage} across school subjects. Founded by ${siteData.ownerName}.`,
  };
}
