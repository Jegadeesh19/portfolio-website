import nodemailer from 'nodemailer';

export const sendResetPasswordEmail = async ({ to, name, resetUrl }) => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    // When SMTP is not configured, log to server console for local/admin recovery
    console.info(
      `[Password Reset] SMTP not configured. Reset link for ${to}: ${resetUrl}`
    );
    return { delivered: false, mode: 'console' };
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: SMTP_FROM || SMTP_USER,
    to,
    subject: 'Portfolio Admin Password Reset',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #0f172a;">
        <h2>Password Reset Request</h2>
        <p>Hello ${name || 'Admin'},</p>
        <p>We received a request to reset your Portfolio Admin Dashboard password. Click the button below within 15 minutes to set a new password:</p>
        <p style="margin: 24px 0;">
          <a href="${resetUrl}" style="background: #6366f1; color: #ffffff; padding: 12px 20px; border-radius: 8px; text-decoration: none; display: inline-block;">
            Reset Password
          </a>
        </p>
        <p style="font-size: 13px; color: #475569;">If you did not request this, you can safely ignore this email.</p>
      </div>
    `,
  });

  return { delivered: true, mode: 'smtp' };
};
