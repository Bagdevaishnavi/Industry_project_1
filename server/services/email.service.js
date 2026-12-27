import nodemailer from "nodemailer";

// Single reusable transporter. In development, if SMTP credentials are not
// configured, we fall back to logging the email to the console instead of
// throwing — so auth flows are still testable without a mail provider.
let transporter = null;

const getTransporter = () => {
  if (transporter) return transporter;

  if (!process.env.SMTP_HOST || !process.env.SMTP_USER) {
    return null;
  }

  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_PORT === "465",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  return transporter;
};

export const sendEmail = async ({ to, subject, html }) => {
  const t = getTransporter();

  if (!t) {
    console.log("=== EMAIL (SMTP not configured, logging instead) ===");
    console.log("To:", to);
    console.log("Subject:", subject);
    console.log(html);
    console.log("=====================================================");
    return { logged: true };
  }

  return t.sendMail({
    from: process.env.EMAIL_FROM || "no-reply@ecommerce.com",
    to,
    subject,
    html
  });
};
