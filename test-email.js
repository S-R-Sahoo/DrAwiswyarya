require("dotenv").config({ path: ".env.local" });
const nodemailer = require("nodemailer");

async function testEmail() {
  console.log("Testing Resend SMTP...");
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_SERVER_HOST,
    port: Number(process.env.EMAIL_SERVER_PORT) || 465,
    secure: true,
    auth: {
      user: process.env.EMAIL_SERVER_USER,
      pass: process.env.EMAIL_SERVER_PASSWORD,
    },
  });

  try {
    const info = await transporter.sendMail({
      from: `"ArkLiFE Diagnostics" <${process.env.EMAIL_FROM}>`,
      to: "test@example.com", // A non-verified email
      subject: "Test Email",
      html: "<p>Test</p>",
    });
    console.log("Success:", info.messageId);
  } catch (err) {
    console.error("Failed to send email:", err.message);
  }
}

testEmail();
