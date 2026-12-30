import { createPageMetadata } from "@/lib/metadata";
import { FaqsView } from "@/components/sections/faqs-view";

export const metadata = createPageMetadata(
  "FAQs",
  "Frequently asked questions for parents and students about Classes 1 to 12 coaching at The Teaching Hub (TTH)."
);

export default function FaqsPage() {
  return <FaqsView />;
}
