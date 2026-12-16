"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { FormInput, FormTextarea } from "./FormInput";
import { submitContactEnquiry } from "@/services/platformService";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name (at least 2 characters)."),
  email: z.string().email("Please enter a valid email address."),
  enquiryType: z.enum([
    "general",
    "support",
    "investor",
    "business",
    "airport-mobility",
  ]),
  organization: z.string().optional(),
  message: z
    .string()
    .min(15, "Please share at least 15 characters describing your enquiry."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [serverFeedback, setServerFeedback] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      enquiryType: "general",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitError(null);
    setServerFeedback(null);
    try {
      const result = await submitContactEnquiry(data);
      if (result.ok) {
        setServerFeedback({
          referenceId: result.referenceId,
          message: result.message,
        });
        reset();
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
