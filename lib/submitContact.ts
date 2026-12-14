const DEFAULT_API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://api.techative.in/api/v1";

/**
 * Sends a lead/contact FormData submission directly to Next.js `/api/contactTeam`
 * so SMTP email delivery always runs, while optionally mirroring to the external API.
 */
export async function submitContactTeam(
  formData: FormData,
  options: { mirrorExternal?: boolean } = {},
): Promise<Response> {
  const { mirrorExternal = true } = options;

  if (mirrorExternal) {
    // Best-effort CRM/backend sync without blocking or skipping email delivery.
    fetch(`${DEFAULT_API_URL}/contacts/contactTeam`, {
      method: "POST",
      body: formData,
    }).catch(() => {});
  }

  return fetch("/api/contactTeam", {
    method: "POST",
    body: formData,
  });
}
