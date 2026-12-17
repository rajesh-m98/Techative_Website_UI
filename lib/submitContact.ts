// const DEFAULT_API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "https://api.techative.in/api/v1";

/**
 * Sends a lead/contact FormData submission directly to Next.js `/api/contactTeam`
 * so Gmail email delivery runs once cleanly without triggering duplicate external 500 errors.
 */
export async function submitContactTeam(
  formData: FormData,
  _options: { mirrorExternal?: boolean } = {},
): Promise<Response> {
  void _options;

  /* Disabled external api.techative.in mirror (was causing duplicate request + 554 SendAsDenied 500 error)
  if (_options.mirrorExternal) {
    fetch(`${DEFAULT_API_URL}/contacts/contactTeam`, {
      method: "POST",
      body: formData,
    }).catch(() => {});
  }
  */

  return fetch("/api/contactTeam", {
    method: "POST",
    body: formData,
  });
}
