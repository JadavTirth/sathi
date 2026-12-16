"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";

const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email address."),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

export function NewsletterForm() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = (values: NewsletterValues) => {
    setSubmittedEmail(values.email);
    reset();
  };

  return (
    <div className="space-y-2">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-2 sm:flex-row"
      >
        <input
          type="email"
          aria-label="Email for launch updates"
          placeholder="you@domain.com"
          className="h-11 flex-1 rounded-lg border border-white/15 bg-white/10 px-3.5 text-sm text-white placeholder:text-white/50 focus:border-[#72C8FF] focus:outline-none"
          {...register("email")}
        />
        <button
          type="submit"
          className="h-11 rounded-lg bg-[#236BFE] px-5 text-sm font-medium text-white transition-colors hover:bg-[#1B5BE0]"
        >
          Notify Me
        </button>
      </form>
      {errors.email && (
        <p role="alert" className="text-xs text-red-300">
          {errors.email.message}
        </p>
      )}
      {submittedEmail && (
        <p
          role="status"
          className="inline-flex items-center gap-1.5 text-xs text-[#86EFAC]"
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>
            Preview validated for {submittedEmail} (connect mailing backend
            before launch).
          </span>
        </p>
      )}
    </div>
  );
}
