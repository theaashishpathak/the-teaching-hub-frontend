import { createPageMetadata } from "@/lib/metadata";
import { AboutView } from "@/components/sections/about-view";

export const metadata = createPageMetadata(
  "About The Teaching Hub",
  "Learn about The Teaching Hub (TTH), an academic coaching centre serving students from Class 1 to Class 12 across academic subjects."
);

export default function AboutPage() {
  return <AboutView />;
}
