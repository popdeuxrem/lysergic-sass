import { WelcomeEmail } from "./email-templates/WelcomeTemplate";

export const sendProvisioningEmail = async (email: string, name: string, plan: string) => {
  const htmlContent = WelcomeEmail(name, plan);
  console.log(`[SYSTEM]: Sending Provisioning Email to ${email}...`);
  // Integrate Resend.com or SendGrid here
  return { success: true, messageId: "LYS-" + Math.random().toString(36).substr(2, 9) };
};
