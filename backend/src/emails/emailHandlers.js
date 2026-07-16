import { createWelcomeEmailTemplate } from "../emails/emailTemplates.js";
import { resendClient, sender } from "../lib/resend.js";

export const sendWelcomeEmail = async (email, name, clientURL) => {
  if (!resendClient) {
    console.warn("Resend API key is missing. Skipping welcome email.");
    return;
  }

  try {
    const data = await resendClient.emails.send({
      from: `${sender.name} <${sender.email}>`,
      to: email,
      subject: "Welcome to Chatify!",
      html: createWelcomeEmailTemplate(name, clientURL),
    });

    console.log("Welcome email sent successfully", data);
  } catch (error) {
    console.error("Error sending welcome email:", error);
    throw error;
  }
};
