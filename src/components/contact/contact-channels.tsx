import { Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { siteData } from "@/data/site";
import { hasConfirmedContact } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function ContactChannels() {
  const { contact } = siteData;

  const rows = [
    {
      label: "Telephone",
      value: hasConfirmedContact(contact.phone)
        ? contact.phone
        : "Pending owner verification",
      href: hasConfirmedContact(contact.phone) ? `tel:${contact.phone}` : undefined,
      cta: "Call TTH",
      icon: Phone,
    },
    {
      label: "WhatsApp",
      value: hasConfirmedContact(contact.whatsapp)
        ? contact.whatsapp
        : "Pending owner verification",
      href: hasConfirmedContact(contact.whatsapp)
        ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`
        : undefined,
      cta: "Message",
      icon: MessageSquare,
    },
    {
      label: "Email",
      value: hasConfirmedContact(contact.email)
        ? contact.email
        : "Pending owner verification",
      href: hasConfirmedContact(contact.email) ? `mailto:${contact.email}` : undefined,
      cta: "Email",
      icon: Mail,
    },
    {
      label: "Centre Address",
      value: hasConfirmedContact(contact.address)
        ? contact.address
        : "Full address and map pin will be published once verified",
      href: hasConfirmedContact(contact.mapUrl) ? contact.mapUrl : undefined,
      cta: "Directions",
      icon: MapPin,
    },
    {
      label: "Visiting Hours",
      value: hasConfirmedContact(contact.timings)
        ? contact.timings
        : "Confirmed visiting and batch hours to be announced",
      href: undefined,
      cta: undefined,
      icon: Clock,
    },
  ];

  return (
    <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {rows.map((row) => {
        const Icon = row.icon;
        return (
          <div
            key={row.label}
            className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
          >
            <dt className="inline-flex items-center gap-2.5 text-sm font-semibold text-[var(--ink)]">
              <Icon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              {row.label}
            </dt>
            <dd className="flex items-center gap-4 text-sm text-[var(--ink-muted)]">
              <span>{row.value}</span>
              {row.href && row.cta ? (
                <Button href={row.href} external variant="link" size="sm">
                  {row.cta}
                </Button>
              ) : null}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
