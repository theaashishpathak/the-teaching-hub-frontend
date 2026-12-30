import { createPageMetadata } from "@/lib/metadata";
import { SubjectsView } from "@/components/sections/subjects-view";

export const metadata = createPageMetadata(
  "Subjects",
  "Multi-subject academic coaching across Classes 1 to 12 at The Teaching Hub (TTH)."
);

export default function SubjectsPage() {
  return <SubjectsView />;
}
