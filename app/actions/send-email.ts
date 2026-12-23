"use server"

import nodemailer from "nodemailer"
import { enquirySchema, needs, type Enquiry } from "@/lib/enquiry"

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`).replace(/\n/g, "<br>")

export async function sendEmail(input: Enquiry): Promise<{ success: boolean }> {
  const parsed = enquirySchema.safeParse(input)
  if (!parsed.success) return { success: false }

  const { name, email, phone, company, need, message, website } = parsed.data
  // Tell bots it worked, so they do not try again.
  if (website) return { success: true }

  const smtpHost = process.env.SMTP_HOST || "send.one.com"
  const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587
  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS
  if (!smtpUser || !smtpPass) {
    console.error("Contact form: SMTP_USER and SMTP_PASS are not set")
    return { success: false }
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    // Port 465 is encrypted from the start; 587 upgrades with STARTTLS.
    secure: smtpPort === 465,
    auth: { user: smtpUser, pass: smtpPass },
    tls: { rejectUnauthorized: false },
  })

  const rows = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone],
    ["Company", company],
    ["Needs", needs.find((item) => item.value === need)?.label ?? ""],
    ["Message", message],
  ].filter(([, value]) => value)

  try {
    await transporter.sendMail({
      from: `"Website Contact" <${smtpUser}>`,
      replyTo: email,
      to: smtpUser,
      subject: `New project enquiry from ${name}`,
      text: rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
      html: rows.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`).join(""),
    })
    return { success: true }
  } catch (error) {
    console.error("Contact form: sending failed", error)
    return { success: false }
  }
}
