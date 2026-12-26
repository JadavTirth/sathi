"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { submitNewsletterInterest } from "@/services/platformService";

import { cn } from "@/lib/utils";

const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  website: z.string().max(0).optional(),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

interface NewsletterFormProps {
  buttonVariant?: "blue" | "yellow";
  centered?: boolean;
}

export function NewsletterForm({
  buttonVariant = "blue",
  centered = false,
}: NewsletterFormProps) {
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
          className="h-11 min-h-11 w-full shrink-0 rounded-lg border border-white/15 bg-white/10 px-3.5 text-sm text-white placeholder:text-white/50 focus:border-[#72C8FF] focus:outline-none sm:flex-1 sm:shrink"
          {...register("email")}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            "h-11 shrink-0 rounded-lg px-5 text-sm font-semibold transition-colors disabled:opacity-60",
            buttonVariant === "yellow"
              ? "bg-[#F5B800] text-[#101828] hover:bg-[#E0A800]"
              : "bg-[#236BFE] font-medium text-white hover:bg-[#1B5BE0]"
          )}
        >
          Notify Me
        </button>
      </form>
      {(errors.email || errorMessage) && (
        <p role="alert" className={cn("text-xs text-red-300", centered && "text-center")}>
          {errors.email?.message || errorMessage}
        </p>
      )}
      {statusMessage && (
        <p
          role="status"
          className={cn(
            "inline-flex items-center gap-1.5 text-xs text-[#86EFAC]",
            centered && "w-full justify-center text-center"
          )}
        >
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
          <span>{statusMessage}</span>
        </p>
      )}
    </div>
  );
}
