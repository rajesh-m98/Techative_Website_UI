import { NextRequest } from "next/server";
import nodemailer from "nodemailer";

// IMPORTANT: Nodemailer requires Node runtime
export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const formDetails = await req.formData();

    const fields: string[] = [];
    const attachments: {
      filename: string;
      content: Buffer;
      contentType: string;
    }[] = [];

    // ✅ ES2015-safe iteration
    for (const [key, value] of Array.from(formDetails.entries())) {
      if (typeof value === "string") {
        fields.push(`<p><strong>${key}:</strong> ${value}</p>`);
      } else if (value instanceof File) {
        const buffer = Buffer.from(await value.arrayBuffer());

        attachments.push({
          filename: value.name,
          content: buffer,
          contentType: value.type,
        });
      }
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      subject: "New Contact Form Submission",
      html: `
        <h2>Contact Form Submission</h2>
        ${fields.join("")}
      `,
      attachments,
    });

    return new Response(
      JSON.stringify({ message: "Email sent successfully" }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);

    return new Response(JSON.stringify({ error: "Failed to send email" }), {
      status: 500,
    });
  }
}
