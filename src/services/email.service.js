import resend from "../config/resend.js";
import escapeHtml from "../utils/escapeHtml.js";

const sendEnquiryNotification = async (enquiry) => {
  try {
    const name = escapeHtml(enquiry.name);
    const email = escapeHtml(enquiry.email);
    const subject = escapeHtml(enquiry.subject);
    const message = escapeHtml(enquiry.message).replace(/\n/g, "<br>");

    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to: process.env.NOTIFICATION_EMAIL,
      subject: `New Portfolio Enquiry: ${enquiry.subject}`,
      replyTo: enquiry.email,

      html: `
        <h2>New Portfolio Enquiry</h2>

        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>

        <hr />

        <h3>Message</h3>
        <p>${message}</p>
      `,
    });

    if (error) {
      console.error("Resend email error:", error.message);
      return { success: false, error };
    }

    console.log("Enquiry notification email sent:", data.id);

    return { success: true, data };
  } catch (error) {
    console.error("Failed to send enquiry notification:", error.message);
    return { success: false, error };
  }
};

export default sendEnquiryNotification;
