import nodemailer from 'nodemailer'
import { env } from '../config/env.js'

const transporter = env.smtp.host
  ? nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.port === 465,
      auth: env.smtp.user ? { user: env.smtp.user, pass: env.smtp.pass } : undefined,
    })
  : null

export async function sendPasswordResetEmail(to, name, link) {
  if (!transporter) {
    console.log(`\n📧 [DEV] SMTP not configured. Password reset link for ${to}:\n   ${link}\n`)
    return
  }
  await transporter.sendMail({
    from: env.smtp.from,
    to,
    subject: 'Reset your Smart Flatmate password',
    text: `Hi ${name},\n\nUse this link to set a new password (valid for 30 minutes):\n${link}\n\nIf you didn't ask for this, you can ignore this email.`,
    html: `<p>Hi ${name},</p><p><a href="${link}">Set a new password</a> (link valid for 30 minutes).</p><p>If you didn't ask for this, you can ignore this email.</p>`,
  })
}
