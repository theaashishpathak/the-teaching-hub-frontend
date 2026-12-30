import { createPageMetadata } from "@/lib/metadata";
import { HomeSwitch } from "@/components/sections/home-switch";

export const metadata = createPageMetadata(
  "Academic Coaching for Classes 1 to 12",
  "The Teaching Hub (TTH) provides structured multi-subject academic coaching for Classes 1 to 12. Founded by ER. Nitin Chauhan."
);

export default function HomePage() {
  return <HomeSwitch />;
}
