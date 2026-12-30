import { createPageMetadata } from "@/lib/metadata";
import { founderData } from "@/data/site";
import { FounderView } from "@/components/sections/founder-view";

export const metadata = createPageMetadata(
  `Founder: ${founderData.name}`,
  `Profile of ${founderData.name}, Owner and Founder of The Teaching Hub (TTH) with Mathematics expertise.`
);

export default function FounderPage() {
  return <FounderView />;
}
