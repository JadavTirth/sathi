"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Info, Loader2, Send } from "lucide-react";
import { FormInput, FormTextarea } from "./FormInput";
import { submitContactEnquiry } from "@/services/platformService";
import { siteConfig } from "@/config/site";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)."),
  email: z.string().trim().email("Please enter a valid email address."),
  enquiryType: z.enum([
    "general",
    "support",
    "investor",
    "business",
    "airport-mobility",
  ]),
  organization: z.string().trim().optional(),
  message: z
    .string()
    .trim()
    .min(15, "Please share at least 15 characters describing your enquiry."),
  companyWebsite: z.string().max(0).optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [serverFeedback, setServerFeedback] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [cooldownActive, setCooldownActive] = useState(false);

  useEffect(() => {
    if (!cooldownActive) return;
    const timer = window.setTimeout(() => setCooldownActive(false), 5000);
    return () => window.clearTimeout(timer);
  }, [cooldownActive]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      enquiryType: "general",
      companyWebsite: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitError(null);
    setServerFeedback(null);

    // Honeypot check for automated spam bots
    if (data.companyWebsite && data.companyWebsite.length > 0) {
      return;
    }

    if (cooldownActive) {
      setSubmitError("Please wait a few seconds before submitting again.");
      return;
    }

    try {
      const result = await submitContactEnquiry({
        name: data.name,
        email: data.email,
        enquiryType: data.enquiryType,
        organization: data.organization,
        message: data.message,
      });
      if (result.ok) {
        setCooldownActive(true);
        setServerFeedback({
          referenceId: result.referenceId,
          message: result.message,
        });
        reset({ enquiryType: data.enquiryType, companyWebsite: "" });
      }
    } catch {
      setSubmitError(
        "Unable to submit right now. Please try again or use a configured email channel."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm sm:p-8"
    >
      {!siteConfig.supabase.isConfigured && (
        <div className="flex items-start gap-2.5 rounded-xl border border-[#E8ECF2] bg-[#F8F9FB] p-3.5 text-xs text-[#667085]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#236BFE]" />
          <span>
            <strong className="font-medium text-[#101828]">
              Preview Submission Mode:
            </strong>{" "}
            Validation runs client-side until Supabase or an email API route is
            configured via environment variables.
          </span>
        </div>
      )}

      {/* Hidden honeypot field for spam filtering */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor="contact-company-website">Website</label>
        <input
          id="contact-company-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("companyWebsite")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormInput
          id="contact-name"
          label="Full Name"
          placeholder="Your name"
          error={errors.name?.message}
          {...register("name")}
        />
        <FormInput
          id="contact-email"
          type="email"
          label="Email Address"
          placeholder="you@domain.com"
          error={errors.email?.message}
          {...register("email")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-type"
            className="block text-sm font-medium text-[#101828]"
          >
            Enquiry Category
          </label>
          <select
            id="contact-type"
            className="w-full rounded-lg border border-[#E8ECF2] bg-[#F8F9FB] px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#236BFE] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]"
            {...register("enquiryType")}
          >
            <option value="general">General Enquiry</option>
            <option value="support">Support Enquiry</option>
            <option value="investor">Investor Enquiry</option>
            <option value="business">Business Partnership</option>
            <option value="airport-mobility">
              Airport &amp; Mobility Partnership
            </option>
          </select>
        </div>

        <FormInput
          id="contact-org"
          label="Organization (Optional)"
          placeholder="Company, airport authority, or fund"
          error={errors.organization?.message}
          {...register("organization")}
        />
      </div>

      <FormTextarea
        id="contact-message"
        label="Message"
        rows={5}
        placeholder="Tell us about your route interest, partnership inquiry, or feedback..."
        error={errors.message?.message}
        {...register("message")}
      />

      {submitError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {submitError}
        </div>
      )}

      {serverFeedback && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-[#16A36A]/30 bg-[#16A36A]/10 p-4 text-sm text-[#101828]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16A36A]" />
          <div>
            <p className="font-semibold">
              Validation Complete · Ref {serverFeedback.referenceId}
            </p>
            <p className="mt-0.5 text-xs text-[#667085]">
              {serverFeedback.message}
            </p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#236BFE] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1B5BE0] disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Validating...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Submit Enquiry</span>
          </>
        )}
      </button>
    </form>
  );
}
