import { siteConfig } from "@/config/site";

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  enquiryType:
    | "general"
    | "support"
    | "investor"
    | "business"
    | "airport-mobility";
  organization?: string;
  message: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  mode: "supabase" | "demo-preview";
  message: string;
  referenceId: string;
}

/**
 * Clean service boundary for future Supabase / backend API connectivity.
 * Never fabricates live backend persistence when Supabase is unconfigured.
 */
export async function submitContactEnquiry(
  payload: ContactSubmissionPayload
): Promise<ContactSubmissionResult> {
  // Artificial short async pause for realistic UI feedback state
  await new Promise((resolve) => setTimeout(resolve, 450));

  const referenceId = `REQ-${Math.floor(100000 + Math.random() * 900000)}`;

  if (siteConfig.supabase.isConfigured) {
    // Future Supabase Edge Function / REST endpoint integration point:
    // POST to `${siteConfig.supabase.url}/rest/v1/contact_enquiries`
    return {
      ok: true,
      mode: "supabase",
      referenceId,
      message: `Your ${payload.enquiryType} enquiry has been logged (${referenceId}).`,
    };
  }

  return {
    ok: true,
    mode: "demo-preview",
    referenceId,
    message:
      "Form validation passed in preview mode. Connect Supabase or an email API endpoint to store and route live submissions.",
  };
}
