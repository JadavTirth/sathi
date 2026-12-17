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
 * Service boundary for Supabase / backend connectivity.
 * When NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set,
 * performs an actual REST POST; otherwise stays honestly in demo-preview mode.
 */
export async function submitContactEnquiry(
  payload: ContactSubmissionPayload
): Promise<ContactSubmissionResult> {
  const referenceId = `REQ-${Math.floor(100000 + Math.random() * 900000)}`;

  if (siteConfig.supabase.isConfigured) {
    const endpoint = `${siteConfig.supabase.url.replace(/\/$/, "")}/rest/v1/contact_enquiries`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: siteConfig.supabase.anonKey,
        Authorization: `Bearer ${siteConfig.supabase.anonKey}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        reference_id: referenceId,
        name: payload.name,
        email: payload.email,
        enquiry_type: payload.enquiryType,
        organization: payload.organization || null,
        message: payload.message,
      }),
    });

    if (!response.ok) {
      throw new Error(`Submission failed with status ${response.status}`);
    }

    return {
      ok: true,
      mode: "supabase",
      referenceId,
      message: `Your ${payload.enquiryType} enquiry has been submitted (${referenceId}).`,
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 350));

  return {
    ok: true,
    mode: "demo-preview",
    referenceId,
    message:
      "Form validation passed in non-production preview mode. Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (or an email API route) to store live enquiries.",
  };
}

export async function submitNewsletterInterest(email: string): Promise<{
  ok: boolean;
  mode: "supabase" | "demo-preview";
  message: string;
}> {
  if (siteConfig.supabase.isConfigured) {
    const endpoint = `${siteConfig.supabase.url.replace(/\/$/, "")}/rest/v1/launch_updates`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: siteConfig.supabase.anonKey,
        Authorization: `Bearer ${siteConfig.supabase.anonKey}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      throw new Error(`Subscription failed with status ${response.status}`);
    }

    return {
      ok: true,
      mode: "supabase",
      message: `Subscribed ${email} for launch updates.`,
    };
  }

  return {
    ok: true,
    mode: "demo-preview",
    message: `Preview validated for ${email} (no mailing backend configured yet).`,
  };
}
