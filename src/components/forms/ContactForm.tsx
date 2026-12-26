"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";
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

const olaInputClass =
  "rounded-none border-[#E0E0E0] bg-white px-3.5 py-3 text-sm text-[#101828] placeholder:text-[#667085] focus:border-[#101828] focus-visible:ring-[#101828]";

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
      setSubmitError("Please wait a few seconds before sending again.");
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
        "Unable to submit right now. Please try again or use a listed email channel."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-[#F2F4F7] p-7 sm:p-10"
    >
      <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#101828]">
        Fill your details
      </h2>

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

      <div className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormInput
            id="contact-name"
            label="Full name"
            placeholder="Your name"
            error={errors.name?.message}
            className={olaInputClass}
            {...register("name")}
          />
          <FormInput
            id="contact-email"
            type="email"
            label="Email address"
            placeholder="you@domain.com"
            error={errors.email?.message}
            className={olaInputClass}
            {...register("email")}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="contact-type"
              className="block text-sm font-medium text-[#101828]"
            >
              Type of enquiry
            </label>
            <select
              id="contact-type"
              className="w-full rounded-none border border-[#E0E0E0] bg-white px-3.5 py-3 text-sm text-[#101828] transition-colors focus:border-[#101828] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101828]"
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
            label="Organization (optional)"
            placeholder="Company, airport, or fund"
            error={errors.organization?.message}
            className={olaInputClass}
            {...register("organization")}
          />
        </div>

        <FormTextarea
          id="contact-message"
          label="Message"
          rows={4}
          placeholder="Write your question, route suggestion, or partnership note..."
          error={errors.message?.message}
          className={olaInputClass}
          {...register("message")}
        />

        {submitError && (
          <div
            role="alert"
            className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {submitError}
          </div>
        )}

        {serverFeedback && (
          <div
            role="status"
            className="flex items-start gap-3 border border-[#16A36A]/35 bg-white p-4 text-sm text-[#101828]"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16A36A]" />
            <div>
              <p className="font-semibold">
                Note checked · Ref {serverFeedback.referenceId}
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
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-none bg-[#101828] px-6 text-sm font-semibold text-white transition-colors hover:bg-black disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <span>Send message</span>
          )}
        </button>

        <div className="space-y-1.5 text-xs leading-relaxed text-[#667085]">
          <p>
            By sending this, you agree to Sathi reviewing your note under our{" "}
            <Link
              href="/privacy-policy"
              className="text-[#101828] underline underline-offset-4 hover:text-[#236BFE]"
            >
              privacy policy
            </Link>
            .
          </p>
          {!siteConfig.supabase.isConfigured && (
            <p>
              Preview mode: validates inputs in your browser until live backend
              or email routing is configured via environment variables.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
