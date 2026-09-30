import { NextRequest } from "next/server";
import nodemailer from "nodemailer";

// 👇 REQUIRED: force dynamic rendering
export const dynamic = "force-dynamic";

// 👇 REQUIRED: Nodemailer needs Node runtime
export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const name = (
      formData.get("name") ||
      formData.get("fullName") ||
      ""
    ).toString();
    const phone = (
      formData.get("contactNumber") ||
      formData.get("phone") ||
      formData.get("mobile") ||
      ""
    ).toString();
    const email = (formData.get("email") || "").toString();
    const city = (
      formData.get("organization") ||
      formData.get("city") ||
      formData.get("company") ||
      ""
    ).toString();
    const requirement = (
      formData.get("message") ||
      formData.get("requirement") ||
      formData.get("goals") ||
      ""
    ).toString();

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

    const host = process.env.SMTP_HOST || "smtp.office365.com";
    const port = parseInt(process.env.SMTP_PORT || "587", 10);
    const user = process.env.SMTP_USER || "support@techative.in";
    const pass = process.env.SMTP_PASS || "Z.818863468998os";

    let transporter;
    if (host && user && pass) {
      transporter = nodemailer.createTransport({
        host,
        port,
        secure: false, // TLS on port 587
        auth: { user, pass },
        tls: {
          ciphers: "SSLv3",
          rejectUnauthorized: false,
        },
      });
    } else {
      transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_PASS,
        },
      });
    }

    const mailTo = process.env.MAIL_TO || "karthick@techative.in";

    const plainText = `Name : ${name}

Phone : ${phone}

Email : ${email}

City : ${city}

Requirement : ${requirement}`;

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; font-size: 15px; color: #000; line-height: 1.6;">
        <p style="margin-bottom: 16px;"><strong>Name :</strong> ${name}</p>
        <p style="margin-bottom: 16px;"><strong>Phone :</strong> ${phone}</p>
        <p style="margin-bottom: 16px;"><strong>Email :</strong> ${email}</p>
        <p style="margin-bottom: 16px;"><strong>City :</strong> ${city}</p>
        <p style="margin-bottom: 16px;"><strong>Requirement :</strong> ${requirement}</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"no-reply@techative.in" <no-reply@techative.in>`,
      to: `"Karthick S" <${mailTo}>`,
      subject: "Techative Enquiry",
      text: plainText,
      html: htmlBody,
      attachments,
    });

    return Response.json({ message: "Email sent successfully" });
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
