import { Resend } from "resend";
import type { InquiryPayload } from "./validation";

export async function sendInquiryNotification(inquiry: InquiryPayload) {
  if (!process.env.RESEND_API_KEY || !process.env.ADMIN_EMAIL) {
    return;
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const submittedAt = new Date().toISOString();

  await resend.emails.send({
    from: "Wholesale Inquiry <onboarding@resend.dev>",
    to: process.env.ADMIN_EMAIL,
    subject: `New Wholesale Inquiry from ${inquiry.name}`,
    text: [
      `Email: ${inquiry.email}`,
      `WhatsApp: ${inquiry.whatsapp || "-"}`,
      `Country / Region: ${inquiry.country || "-"}`,
      `Product Interest: ${inquiry.productInterest || "-"}`,
      `Product Category: ${inquiry.productCategory || "-"}`,
      `Product Type: ${inquiry.productType || "-"}`,
      `Buyer Type: ${inquiry.buyerType || "-"}`,
      `Required Quantity: ${inquiry.quantity || "-"}`,
      `Message: ${inquiry.message}`,
      `Submit Time: ${submittedAt}`
    ].join("\n")
  });
}
