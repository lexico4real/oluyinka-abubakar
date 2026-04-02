import nodemailer from "nodemailer";

function createTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) return null;

  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });
}

export async function sendContactNotification(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<void> {
  const transporter = createTransporter();
  if (!transporter) {
    console.warn("Email not configured — skipping notification");
    return;
  }

  const recipient = process.env.GMAIL_USER!;

  await transporter.sendMail({
    from: `"Portfolio Contact Form" <${recipient}>`,
    to: recipient,
    replyTo: data.email,
    subject: `New message from ${data.name}: ${data.subject}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1a1a1a; border-bottom: 2px solid #3b82f6; padding-bottom: 8px;">
          New Contact Form Submission
        </h2>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr>
            <td style="padding: 8px 0; color: #666; width: 100px;"><strong>From:</strong></td>
            <td style="padding: 8px 0;">${data.name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666;"><strong>Email:</strong></td>
            <td style="padding: 8px 0;"><a href="mailto:${data.email}">${data.email}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666;"><strong>Subject:</strong></td>
            <td style="padding: 8px 0;">${data.subject}</td>
          </tr>
        </table>
        <div style="background: #f9fafb; border-left: 4px solid #3b82f6; padding: 16px; border-radius: 4px;">
          <strong style="color: #666;">Message:</strong>
          <p style="margin: 8px 0 0; white-space: pre-wrap;">${data.message}</p>
        </div>
        <p style="color: #999; font-size: 12px; margin-top: 24px;">
          You can reply directly to this email to respond to ${data.name}.
        </p>
      </div>
    `,
  });
}
