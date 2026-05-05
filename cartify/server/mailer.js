/* ============================================================
   mailer.js — Nodemailer transport and email templates
============================================================ */

const nodemailer = require('nodemailer');

// Create a reusable transporter from .env settings
const transporter = nodemailer.createTransport({
  host:   process.env.EMAIL_HOST   || 'smtp.gmail.com',
  port:   parseInt(process.env.EMAIL_PORT || '587'),
  secure: process.env.EMAIL_SECURE === 'true',   // true = port 465
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});


/**
 * Send a password reset email.
 * @param {string} toEmail     — recipient address
 * @param {string} firstName   — recipient's first name
 * @param {string} resetLink   — full URL with reset token
 */
async function sendPasswordResetEmail(toEmail, firstName, resetLink) {
  const mailOptions = {
    from:    `"Cartify" <${process.env.EMAIL_USER}>`,
    to:      toEmail,
    subject: 'Reset your Cartify password',
    html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset your password</title>
</head>
<body style="margin:0;padding:0;background:#f5f6fa;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif">

  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f6fa;padding:40px 0">
    <tr>
      <td align="center">
        <table width="520" cellpadding="0" cellspacing="0"
               style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,.08)">

          <!-- Header -->
          <tr>
            <td style="background:#4f6ef7;padding:32px 40px;text-align:center">
              <span style="font-size:22px;font-weight:800;color:#fff;letter-spacing:-.02em">
                Cart<span style="color:#c7d2fe">ify</span>
              </span>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px 40px 32px">
              <h1 style="margin:0 0 12px;font-size:22px;font-weight:700;color:#0f1117">
                Reset your password
              </h1>
              <p style="margin:0 0 24px;font-size:15px;color:#5a5f75;line-height:1.6">
                Hi ${firstName}, we received a request to reset the password
                for your Cartify account. Click the button below to choose a
                new password. This link expires in <strong>1 hour</strong>.
              </p>

              <!-- CTA button -->
              <table cellpadding="0" cellspacing="0" style="margin:0 0 28px">
                <tr>
                  <td style="background:#4f6ef7;border-radius:8px">
                    <a href="${resetLink}"
                       style="display:inline-block;padding:14px 32px;font-size:15px;
                              font-weight:700;color:#fff;text-decoration:none;
                              border-radius:8px;letter-spacing:.01em">
                      Reset Password
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 8px;font-size:13px;color:#9ea3b5">
                Or copy and paste this link into your browser:
              </p>
              <p style="margin:0 0 28px;font-size:12px;color:#4f6ef7;word-break:break-all">
                ${resetLink}
              </p>

              <hr style="border:none;border-top:1px solid #e2e4ec;margin:0 0 24px">

              <p style="margin:0;font-size:13px;color:#9ea3b5;line-height:1.6">
                If you didn't request a password reset, you can safely ignore
                this email. Your password won't change until you click the link
                above and create a new one.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f5f6fa;padding:20px 40px;text-align:center">
              <p style="margin:0;font-size:12px;color:#9ea3b5">
                © ${new Date().getFullYear()} Cartify. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>
    `,
  };

  await transporter.sendMail(mailOptions);
}


/**
 * Verify the SMTP connection on startup.
 * Logs success or a helpful error message.
 */
async function verifyMailer() {
  try {
    await transporter.verify();
    console.log('✅  Email (SMTP) connection verified');
  } catch (err) {
    console.warn('⚠️   Email connection failed:', err.message);
    console.warn('    Check EMAIL_USER and EMAIL_PASS in your .env file.');
  }
}

module.exports = { sendPasswordResetEmail, verifyMailer };
