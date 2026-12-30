import { createPageMetadata } from "@/lib/metadata";
import { ProgrammesView } from "@/components/sections/programmes-view";

export const metadata = createPageMetadata(
  "Academic Programmes (Classes 1 to 12)",
  "Explore Primary, Middle School, Secondary, and Senior Secondary academic programmes at The Teaching Hub (TTH)."
);

export default function ProgrammesPage() {
  return <ProgrammesView />;
}
