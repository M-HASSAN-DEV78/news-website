/**
 * Provider-agnostic email stub. Wire up a real provider (SendGrid, SES,
 * Nodemailer + SMTP, etc.) here without touching any controller code.
 * In development it just logs the message so the reset flow is testable
 * end-to-end without external services.
 */
const sendEmail = async ({ to, subject, text, html }) => {
  if (process.env.NODE_ENV !== 'production') {
    console.log('----- [email:dev] -----');
    console.log(`To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(text || html);
    console.log('------------------------');
    return { delivered: false, dev: true };
  }

  // TODO: integrate a real provider for production use.
  console.warn('[email] No email provider configured for production.');
  return { delivered: false };
};

const sendPasswordResetEmail = async (user, rawToken, clientUrl) => {
  const resetUrl = `${clientUrl}/reset-password?token=${rawToken}`;
  return sendEmail({
    to: user.email,
    subject: 'Reset your password',
    text: `Hi ${user.name}, use this link to reset your password: ${resetUrl}. This link expires shortly.`,
  });
};

module.exports = { sendEmail, sendPasswordResetEmail };
