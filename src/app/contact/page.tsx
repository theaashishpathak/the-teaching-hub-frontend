import { createPageMetadata } from "@/lib/metadata";
import { ContactView } from "@/components/sections/contact-view";

export const metadata = createPageMetadata(
  "Contact & Enquiry",
  "Enquire about Classes 1 to 12 academic coaching and subject availability at The Teaching Hub (TTH)."
);

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ class?: string }>;
}) {
  const params = await searchParams;
  return <ContactView initialClassSlug={params.class ?? ""} />;
}
