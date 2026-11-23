const nodemailer = require('nodemailer');

// Optional email alerts. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and NOTIFY_EMAIL in Render.
// Without them, new orders are still saved to the dashboard; alerts are just logged.
let transport = null;
if (process.env.SMTP_HOST && process.env.NOTIFY_EMAIL) {
  transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
}

async function notify(subject, text) {
  if (!transport) {
    console.log(`[notify] ${subject}\n${text}`);
    return;
  }
  try {
    await transport.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.NOTIFY_EMAIL,
      subject,
      text,
    });
  } catch (err) {
    console.error('[notify] email failed:', err.message);
  }
}

module.exports = { notify };
