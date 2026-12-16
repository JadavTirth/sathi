import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface BaseProps {
  label: string;
  id: string;
  error?: string;
}

type InputFieldProps = BaseProps & InputHTMLAttributes<HTMLInputElement>;
type TextareaFieldProps = BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>;

export function FormInput({
  label,
  id,
  error,
  className,
  ...props
}: InputFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[#101828]">
        {label}
      </label>
      <input
        id={id}
        className={cn(
          "w-full rounded-lg border bg-[#F8F9FB] px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] transition-colors focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]",
          error ? "border-red-500" : "border-[#E8ECF2] focus:border-[#236BFE]",
          className
        )}
        {...props}
      />
      {error && (
        <p role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function FormTextarea({
  label,
  id,
  error,
  className,
  ...props
}: TextareaFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[#101828]">
        {label}
      </label>
      <textarea
        id={id}
        className={cn(
          "w-full rounded-lg border bg-[#F8F9FB] px-3.5 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] transition-colors focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#236BFE]",
          error ? "border-red-500" : "border-[#E8ECF2] focus:border-[#236BFE]",
          className
        )}
        {...props}
      />
      {error && (
        <p role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
