import type { ReactNode } from "react";
import { Briefcase, Building, LifeBuoy, Mail, Plane } from "lucide-react";
import { brandConfig, buildPageMetadata } from "@/config/brand";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = buildPageMetadata(
  "Contact & Partnerships",
  "Reach out for general enquiries, support, investor conversations, business partnerships, or airport and mobility collaboration.",
  "/contact"
);

function XBrandIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2H21.5l-7.11 8.127L22.75 22h-6.54l-5.12-6.7L5.22 22H1.96l7.61-8.698L1.5 2h6.7l4.63 6.122L18.244 2Zm-1.14 18h1.805L7.23 3.9H5.294L17.104 20Z" />
    </svg>
  );
}

function InstagramBrandIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeBrandIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedinBrandIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <line x1="8" y1="10.5" x2="8" y2="17" />
      <circle cx="8" cy="7.5" r="0.8" fill="currentColor" stroke="none" />
      <path d="M12 17v-4a2.5 2.5 0 0 1 5 0v4" />
    </svg>
  );
}

export default function ContactPage() {
  const { contact, social, name } = brandConfig;

  const channels = [
    {
      icon: Mail,
      title: "General Enquiries",
      email: contact.generalEmail,
      note: "Questions about shared rides and upcoming launch dates.",
    },
    {
      icon: LifeBuoy,
      title: "Support Enquiries",
      email: contact.supportEmail,
      note: "Questions around verification checks, safety, or policy drafts.",
    },
    {
      icon: Briefcase,
      title: "Investor Enquiries",
      email: contact.investorEmail,
      note: "Notes regarding the December 2026 brief and build roadmap.",
    },
    {
      icon: Building,
      title: "Business Partnerships",
      email: contact.partnershipsEmail,
      note: "Workplace commutes, regional hubs, and partner programs.",
    },
    {
      icon: Plane,
      title: "Airport & Mobility Partnerships",
      email: contact.partnershipsEmail,
      note: "Early route discussions with airport and transit authorities.",
    },
  ];

  const socialItems: { label: string; href: string | null; icon: ReactNode }[] = [
    { label: "Twitter / X", href: social.xUrl, icon: <XBrandIcon /> },
    { label: "Instagram", href: social.instagramUrl, icon: <InstagramBrandIcon /> },
    { label: "YouTube", href: social.youtubeUrl, icon: <YoutubeBrandIcon /> },
    { label: "LinkedIn", href: social.linkedinUrl, icon: <LinkedinBrandIcon /> },
  ];

  return (
    <div className="bg-white text-[#101828]">
      {/* Section 1: Hero & Form (Ola Electric /contact-us structure) */}
      <section className="bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <Breadcrumbs items={[{ label: "Contact Us" }]} />

          <div className="mt-4 grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left column: Clean geometric heading + human copy + flat channel list */}
            <div className="lg:col-span-6">
              <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#101828] sm:text-5xl">
                Contact Us
              </h1>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-[#333333]">
                Have questions for us or want to reach out? We&apos;d love to
                hear from you.
              </p>

              <div className="mt-12">
                <h2 className="font-display text-lg font-semibold tracking-[-0.015em] text-[#101828]">
                  Where to reach us
                </h2>

                <ul className="mt-6 space-y-5">
                  {channels.map((channel) => {
                    const Icon = channel.icon;
                    return (
                      <li key={channel.title} className="flex items-start gap-3.5">
                        <Icon
                          aria-hidden="true"
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#101828]"
                        />
                        <div className="space-y-0.5 text-sm">
                          <p className="font-medium text-[#101828]">
                            {channel.title}{" "}
                            <span className="font-normal text-[#667085]">
                              — {channel.note}
                            </span>
                          </p>
                          {channel.email ? (
                            <a
                              href={`mailto:${channel.email}`}
                              className="inline-block font-medium text-[#16A36A] hover:underline"
                            >
                              {channel.email}
                            </a>
                          ) : (
                            <p className="text-xs text-[#667085]">
                              Configured via environment variables · use the form
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Right column: Sharp cool-gray #F2F4F7 form container */}
            <div className="lg:col-span-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Follow Us dark charcoal editorial banner */}
      <section className="bg-[#161C20] text-white">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="py-16 sm:py-24 lg:col-span-6">
              <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
                Follow Us
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#D5D9EA] sm:text-lg">
                Join us in making everyday road journeys across India simpler to
                share and split fairly.
              </p>

              <p className="mt-10 text-sm font-medium text-white">
                Don&apos;t miss out on any updates!
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {socialItems.map(({ label, href, icon }) =>
                  href ? (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 text-white transition-colors hover:border-white hover:bg-white/10"
                    >
                      {icon}
                    </a>
                  ) : (
                    <span
                      key={label}
                      title={`${label} link will be added at launch`}
                      aria-label={`${label} (coming at launch)`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/55"
                    >
                      {icon}
                    </span>
                  )
                )}
              </div>
              {!social.xUrl &&
                !social.instagramUrl &&
                !social.youtubeUrl &&
                !social.linkedinUrl && (
                  <p className="mt-3 text-xs text-[#9BA8B4]">
                    Social profiles open closer to public launch.
                  </p>
                )}
            </div>

            {/* Right studio visual flush to bottom like Ola Electric */}
            <div className="pt-4 lg:col-span-6 lg:pt-10">
              <svg
                viewBox="0 0 560 440"
                fill="none"
                className="block h-auto w-full"
                aria-label={`${name} mobility vehicle in clean studio lighting`}
              >
                <rect width="560" height="440" fill="#1D252B" />
                {/* Ribbed architectural studio wall */}
                {Array.from({ length: 18 }, (_, i) => (
                  <line
                    key={i}
                    x1={24 + i * 30}
                    y1="0"
                    x2={24 + i * 30}
                    y2="340"
                    stroke="#28323A"
                    strokeWidth="2"
                  />
                ))}
                {/* Illuminated brand wordmark on wall */}
                <text
                  x="280"
                  y="112"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  opacity="0.9"
                  fontSize="36"
                  fontWeight="700"
                  letterSpacing="0.06em"
                >
                  {name.toUpperCase()}
                </text>
                {/* Studio matte plinth */}
                <polygon
                  points="36,385 110,330 450,330 524,385 524,440 36,440"
                  fill="#11161A"
                />
                <polygon
                  points="36,385 524,385 524,394 36,394"
                  fill="#2C353D"
                />
                {/* Clean electric-blue hatchback/sedan silhouette centered on plinth */}
                <g transform="translate(132, 232)">
                  <ellipse cx="148" cy="116" rx="118" ry="12" fill="#080B0E" opacity="0.7" />
                  <path
                    d="M28 96 L44 58 L84 32 L212 32 L252 62 L274 72 L278 96 Z"
                    fill="#72C8FF"
                  />
                  <path
                    d="M90 38 L146 38 L146 62 L58 62 Z"
                    fill="#101828"
                  />
                  <path
                    d="M156 38 L208 38 L236 62 L156 62 Z"
                    fill="#101828"
                  />
                  <circle cx="80" cy="98" r="21" fill="#101828" stroke="#D5D9EA" strokeWidth="3" />
                  <circle cx="222" cy="98" r="21" fill="#101828" stroke="#D5D9EA" strokeWidth="3" />
                  <rect x="252" y="76" width="18" height="7" rx="3.5" fill="#FFFFFF" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
