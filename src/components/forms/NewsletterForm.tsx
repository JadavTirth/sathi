"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { submitNewsletterInterest } from "@/services/platformService";

const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  website: z.string().max(0).optional(),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

export function NewsletterForm() {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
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
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { website: "" },
  });

  const onSubmit = async (values: NewsletterValues) => {
    setErrorMessage(null);
    setStatusMessage(null);

    if (values.website && values.website.length > 0) return;

    if (cooldownActive) {
      setErrorMessage("Please wait a moment before submitting again.");
      return;
    }

    try {
      const result = await submitNewsletterInterest(values.email);
      if (result.ok) {
        setCooldownActive(true);
        setStatusMessage(result.message);
        reset({ email: "", website: "" });
      }
    } catch {
      setErrorMessage("Unable to save interest right now.");
    }
  };

  return (
    <div className="space-y-2">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-2 sm:flex-row"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
        >
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>
        <input
          type="email"
          aria-label="Email for launch updates"
          placeholder="you@domain.com"
          className="h-11 flex-1 rounded-lg border border-white/15 bg-white/10 px-3.5 text-sm text-white placeholder:text-white/50 focus:border-[#72C8FF] focus:outline-none"
          {...register("email")}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="h-11 rounded-lg bg-[#236BFE] px-5 text-sm font-medium text-white transition-colors hover:bg-[#1B5BE0] disabled:opacity-60"
        >
          Notify Me
        </button>
      </form>
      {(errors.email || errorMessage) && (
        <p role="alert" className="text-xs text-red-300">
          {errors.email?.message || errorMessage}
        </p>
      )}
      {statusMessage && (
        <p
          role="status"
          className="inline-flex items-center gap-1.5 text-xs text-[#86EFAC]"
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>{statusMessage}</span>
        </p>
      )}
    </div>
  );
}
