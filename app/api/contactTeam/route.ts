import { NextRequest } from "next/server";
import nodemailer from "nodemailer";

// 👇 REQUIRED: force dynamic rendering
export const dynamic = "force-dynamic";

// 👇 REQUIRED: Nodemailer needs Node runtime
export const runtime = "nodejs";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

type AttachmentInput = {
  filename: string;
  content: Buffer;
  contentType: string;
};

type SendMailPayload = {
  to: string[];
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
  attachments: AttachmentInput[];
};

async function sendViaResend(apiKey: string, payload: SendMailPayload) {
  const from =
    process.env.RESEND_FROM || "Techative Solutions <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: payload.to,
      reply_to: payload.replyTo,
      subject: payload.subject,
      text: payload.text,
      html: payload.html,
      attachments:
        payload.attachments.length > 0
          ? payload.attachments.map((file) => ({
              filename: file.filename,
              content: file.content.toString("base64"),
            }))
          : undefined,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      `Resend API error (${res.status}): ${data?.message || res.statusText}`,
    );
  }
  return { provider: "resend", id: data?.id || null };
}

async function sendViaBrevo(apiKey: string, payload: SendMailPayload) {
  const senderEmail =
    process.env.BREVO_FROM || process.env.MAIL_TO || "karthick@techative.in";

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: "Techative Solutions", email: senderEmail },
      to: payload.to.map((email) => ({ email })),
      replyTo: payload.replyTo ? { email: payload.replyTo } : undefined,
      subject: payload.subject,
      textContent: payload.text,
      htmlContent: payload.html,
      attachment:
        payload.attachments.length > 0
          ? payload.attachments.map((file) => ({
              name: file.filename,
              content: file.content.toString("base64"),
            }))
          : undefined,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      `Brevo API error (${res.status}): ${data?.message || res.statusText}`,
    );
  }
  return { provider: "brevo", id: data?.messageId || null };
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const name = (
      formData.get("name") ||
      formData.get("fullName") ||
      formData.get("full_Name") ||
      ""
    )
      .toString()
      .trim();
    const phone = (
      formData.get("contactNumber") ||
      formData.get("phone") ||
      formData.get("mobile") ||
      ""
    )
      .toString()
      .trim();
    const email = (formData.get("email") || "").toString().trim();
    const organization = (
      formData.get("organization") ||
      formData.get("city") ||
      formData.get("company") ||
      ""
    )
      .toString()
      .trim();
    const industry = (formData.get("industry") || "").toString().trim();
    const inquiryType = (
      formData.get("inquiryType") ||
      formData.get("projectType") ||
      formData.get("careerType") ||
      ""
    )
      .toString()
      .trim();
    const companyTurnover = (formData.get("companyTurnover") || "")
      .toString()
      .trim();
    const timeline = (formData.get("timeline") || "").toString().trim();
    const requirement = (
      formData.get("message") ||
      formData.get("requirement") ||
      formData.get("goals") ||
      formData.get("description") ||
      ""
    )
      .toString()
      .trim();

    if (!name && !email && !phone) {
      return Response.json(
        { error: "Contact details are required." },
        { status: 400 },
      );
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (phone && phoneDigits.length !== 10) {
      return Response.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 },
      );
    }

    const attachments: {
      filename: string;
      content: Buffer;
      contentType: string;
    }[] = [];

    for (const [key, value] of Array.from(formData.entries())) {
      if (value instanceof File && value.size > 0) {
        const buffer = Buffer.from(await value.arrayBuffer());
        attachments.push({
          filename: value.name,
          content: buffer,
          contentType: value.type,
        });
      }
    }

    const mailToRaw = process.env.MAIL_TO || "karthick@techative.in";
    const recipients = mailToRaw
      .split(",")
      .map((addr) => addr.trim())
      .filter(Boolean);

    const contactDetails = [
      phoneDigits ? `Phone: ${phoneDigits}` : "",
      email ? `Email: ${email}` : "",
      organization ? `Organization: ${organization}` : "",
      industry ? `Industry: ${industry}` : "",
      inquiryType ? `Category: ${inquiryType}` : "",
      companyTurnover ? `Company Turnover: ${companyTurnover}` : "",
      timeline ? `Timeline: ${timeline}` : "",
    ].filter(Boolean);

    const plainText = [
      "Hi Team,",
      "",
      `${name || "A visitor"}${organization ? ` from ${organization}` : ""} sent a message${industry ? ` (${industry})` : ""}.`,
      requirement ? `\nMessage:\n${requirement}` : "",
      contactDetails.length > 0
        ? `\nContact Details:\n${contactDetails.join("\n")}`
        : "",
    ]
      .filter(Boolean)
      .join("\n");

    const telHref = phoneDigits ? `tel:${phoneDigits}` : "";
    const emailHref = email ? `mailto:${email}` : "";

    // Lightweight, readable HTML with direct tap-to-call (tel:) and tap-to-email (mailto:) links.
    const gmailHtmlBody = `<div style="font-family: Arial, Helvetica, sans-serif; font-size: 14px; line-height: 1.65; color: #1e293b;">
  <p style="margin: 0 0 12px;">Hi Team,</p>
  <p style="margin: 0 0 14px;">
    <strong>${escapeHtml(name || "A visitor")}</strong>${organization ? ` from <strong>${escapeHtml(organization)}</strong>` : ""} sent a message${industry ? ` (<strong>${escapeHtml(industry)}</strong>)` : ""}.
  </p>
  ${
    requirement
      ? `<p style="margin: 0 0 16px; padding: 10px 14px; background-color: #f8fafc; border-left: 3px solid #2563eb; color: #0f172a; white-space: pre-line;"><strong>Message:</strong><br />${escapeHtml(requirement)}</p>`
      : ""
  }
  <p style="margin: 0 0 6px;"><strong>Contact Details</strong></p>
  ${
    phoneDigits
      ? `<p style="margin: 0 0 4px;">Phone: <a href="${telHref}" style="color: #1d4ed8; text-decoration: underline;">${escapeHtml(phoneDigits)}</a></p>`
      : ""
  }
  ${
    email
      ? `<p style="margin: 0 0 4px;">Email: <a href="${emailHref}" style="color: #1d4ed8; text-decoration: underline;">${escapeHtml(email)}</a></p>`
      : ""
  }
  ${organization ? `<p style="margin: 0 0 4px;">Organization: ${escapeHtml(organization)}</p>` : ""}
  ${industry ? `<p style="margin: 0 0 4px;">Industry: ${escapeHtml(industry)}</p>` : ""}
  ${inquiryType ? `<p style="margin: 0 0 4px;">Category: ${escapeHtml(inquiryType)}</p>` : ""}
  ${companyTurnover ? `<p style="margin: 0 0 4px;">Company Turnover: ${escapeHtml(companyTurnover)}</p>` : ""}
  ${timeline ? `<p style="margin: 0;">Timeline: ${escapeHtml(timeline)}</p>` : ""}
</div>`;

    const htmlRows = [
      { label: "Name", value: name },
      { label: "Phone", value: phoneDigits || phone },
      { label: "Email", value: email },
      { label: "Organization / City", value: organization },
      industry ? { label: "Industry", value: industry } : null,
      inquiryType ? { label: "Inquiry Type", value: inquiryType } : null,
      companyTurnover ? { label: "Company Turnover", value: companyTurnover } : null,
      timeline ? { label: "Timeline", value: timeline } : null,
      { label: "Requirement", value: requirement },
    ].filter((row): row is { label: string; value: string } => Boolean(row));

    const leadSummary = [name, organization ? `(${organization})` : ""]
      .filter(Boolean)
      .join(" ");
    const subject = inquiryType
      ? `New Website Enquiry — ${leadSummary || inquiryType} [${inquiryType}]`
      : `New Website Enquiry — ${leadSummary || "Techative"}`;

    const mailtoHref = email
      ? `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
          `Re: Your enquiry with Techative Solutions`,
        )}`
      : "";

    const htmlBody = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:24px;background-color:#f4f8ff;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #dbeafe;border-radius:12px;overflow:hidden;">
    <tr>
      <td style="padding:18px 24px;background-color:#0f296b;color:#ffffff;">
        <p style="margin:0;font-size:12px;letter-spacing:0.8px;text-transform:uppercase;color:#7dd3fc;font-weight:bold;">
          Techative Website Enquiry
        </p>
        <h2 style="margin:6px 0 0;font-size:18px;font-weight:bold;color:#ffffff;">
          ${escapeHtml(name || "Website Visitor")}${inquiryType ? ` — ${escapeHtml(inquiryType)}` : ""}
        </h2>
      </td>
    </tr>
    <tr>
      <td style="padding:20px 24px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
          ${htmlRows
            .map(
              (row) => `
          <tr>
            <td style="padding:9px 12px 9px 0;border-bottom:1px solid #e2e8f0;font-size:13px;font-weight:bold;color:#475569;width:150px;vertical-align:top;">
              ${escapeHtml(row.label)}
            </td>
            <td style="padding:9px 0;border-bottom:1px solid #e2e8f0;font-size:14px;color:#0f172a;vertical-align:top;white-space:pre-line;">
              ${escapeHtml(row.value || "-")}
            </td>
          </tr>`,
            )
            .join("")}
        </table>
        ${
          mailtoHref
            ? `
        <div style="margin-top:20px;">
          <a href="${mailtoHref}" style="display:inline-block;padding:10px 18px;background-color:#1d4ed8;color:#ffffff;text-decoration:none;border-radius:999px;font-size:13px;font-weight:bold;">
            Reply to ${escapeHtml(name || email)}
          </a>
        </div>`
            : ""
        }
      </td>
    </tr>
    <tr>
      <td style="padding:12px 24px;background-color:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
        Submitted via techative.in contact form
      </td>
    </tr>
  </table>
</body>
</html>`;

    const mailPayload: SendMailPayload = {
      to: recipients,
      replyTo: email || undefined,
      subject,
      text: plainText,
      html: htmlBody,
      attachments,
    };

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const brevoApiKey = process.env.BREVO_API_KEY?.trim();
    const gmailUser = process.env.GMAIL_USER?.trim();
    const gmailPass = process.env.GMAIL_PASS?.replace(/\s+/g, "").trim();

    if (resendApiKey) {
      const result = await sendViaResend(resendApiKey, mailPayload);
      return Response.json({
        message: "Email sent successfully",
        ...result,
      });
    }

    if (brevoApiKey) {
      const result = await sendViaBrevo(brevoApiKey, mailPayload);
      return Response.json({
        message: "Email sent successfully",
        ...result,
      });
    }

    const useGmail = Boolean(gmailUser && gmailPass);
    const host = process.env.SMTP_HOST || "smtp.office365.com";
    const port = parseInt(process.env.SMTP_PORT || "587", 10);
    const user = process.env.SMTP_USER || "support@techative.in";
    const pass = process.env.SMTP_PASS || "Z.818863468998os";

    const transporter = useGmail
      ? nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: gmailUser,
            pass: gmailPass,
          },
        })
      : nodemailer.createTransport({
          host,
          port,
          secure: port === 465,
          auth: { user, pass },
          tls: {
            minVersion: "TLSv1.2",
            rejectUnauthorized: false,
          },
        });

    const senderAddress = useGmail ? gmailUser : user;
    // Use a neutral display name and omit cross-domain Reply-To on free Gmail relays
    // so Microsoft 365 does not flag it as company-name impersonation.
    const senderName = useGmail ? "Website Lead Desk" : "Techative Solutions";
    const finalSubject = useGmail
      ? `New message from ${name || "visitor"}${organization ? ` (${organization})` : ""}`
      : subject;
    const info = await transporter.sendMail({
      from: `"${senderName}" <${senderAddress}>`,
      to: recipients,
      replyTo: useGmail ? undefined : email || undefined,
      subject: finalSubject,
      text: plainText,
      html: useGmail ? gmailHtmlBody : htmlBody,
      attachments: attachments.length > 0 ? attachments : undefined,
    });

    if (!info.accepted || info.accepted.length === 0) {
      throw new Error("SMTP server did not accept any recipients.");
    }

    return Response.json({
      message: "Email sent successfully",
      provider: useGmail ? "gmail" : "smtp",
      from: senderAddress,
      to: info.accepted,
      rejected: info.rejected,
      response: info.response,
      id: info.messageId || null,
    });
  } catch (error: any) {
    console.error("Error sending email:", error);
    return Response.json(
      {
        error: "Failed to send email",
        details: error?.message || String(error),
      },
      { status: 500 }
    );
  }
}
