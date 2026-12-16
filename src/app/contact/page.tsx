import { Mail, Building, Briefcase, Plane, LifeBuoy } from "lucide-react";
import { brandConfig, buildPageMetadata } from "@/config/brand";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = buildPageMetadata(
  "Contact & Partnerships",
  "Reach out for general enquiries, support, investor conversations, business partnerships, or airport and mobility collaboration.",
  "/contact"
);

export default function ContactPage() {
  const { contact } = brandConfig;

  const channels = [
    {
      icon: Mail,
      title: "General Enquiries",
      email: contact.generalEmail,
      note: "Questions about the route-based carpooling concept and upcoming launch.",
    },
    {
      icon: LifeBuoy,
      title: "Support Enquiries",
      email: contact.supportEmail,
      note: "Questions around safety architecture, verification, or policy drafts.",
    },
    {
      icon: Briefcase,
      title: "Investor Enquiries",
      email: contact.investorEmail,
      note: "Discussions regarding the December 2026 Investor Brief and build roadmap.",
    },
    {
      icon: Building,
      title: "Business Partnerships",
      email: contact.partnershipsEmail,
      note: "Enterprise commute programs, regional hubs, and aggregator integrations.",
    },
    {
      icon: Plane,
      title: "Airport & Mobility Partnerships",
      email: contact.partnershipsEmail,
      note: "Exploratory corridor discussions with transit and airport authorities.",
    },
  ];

  return (
    <SectionContainer variant="light">
      <Breadcrumbs items={[{ label: "Contact & Partnerships" }]} />

      <div className="max-w-3xl space-y-4">
        <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
          Get in Touch
        </span>
        <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-5xl">
          Conversations for travellers, investors, and mobility partners.
        </h1>
        <p className="text-base leading-relaxed text-[#667085] sm:text-lg">
          Select an enquiry category below or route emails via configured
          environment variables when deploying to production.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          {channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <div
                key={channel.title}
                className="rounded-2xl border border-[#E8ECF2] bg-white p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#236BFE]/10 text-[#236BFE]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="space-y-1">
                    <h2 className="text-sm font-semibold text-[#101828]">
                      {channel.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-[#667085]">
                      {channel.note}
                    </p>
                    {channel.email ? (
                      <a
                        href={`mailto:${channel.email}`}
                        className="inline-block pt-1 font-mono text-xs font-medium text-[#236BFE] hover:underline"
                      >
                        {channel.email}
                      </a>
                    ) : (
                      <p className="pt-1 font-mono text-[11px] text-[#98A2B3]">
                        Configured via environment variable at launch (use form)
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </SectionContainer>
  );
}
