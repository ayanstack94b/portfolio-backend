import "dotenv/config";

import sendEnquiryNotification from "../src/services/email.service.js";

const testEnquiry = {
  name: "Portfolio Test",
  email: "test@example.com",
  subject: "Testing Resend integration",
  message:
    "This is a test email from the Portfolio Backend. If you received this, Resend is working.",
};

const result = await sendEnquiryNotification(testEnquiry);

if (!result.success) {
  console.error("Email test failed.");
  process.exit(1);
}

console.log("Email test completed successfully.");
process.exit(0);
