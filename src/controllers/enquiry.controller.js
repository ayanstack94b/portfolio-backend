import Enquiry from "../models/Enquiry.js";
import sendEnquiryNotification from "../services/email.service.js";

export const submitEnquiry = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    // Save enquiry first
    const enquiry = await Enquiry.create({
      name,
      email,
      subject,
      message,
    });

    // Attempt email notification without affecting saved enquiry
    const notification = await sendEnquiryNotification(enquiry);

    if (!notification.success) {
      console.error(
        "Enquiry saved, but email notification failed:",
        enquiry._id,
      );
    }

    return res.status(201).json({
      success: true,
      message: "Your enquiry has been submitted successfully",
      data: {
        enquiry: {
          id: enquiry._id,
          name: enquiry.name,
          email: enquiry.email,
          subject: enquiry.subject,
          createdAt: enquiry.createdAt,
        },
        notificationSent: notification.success,
      },
    });
  } catch (error) {
    next(error);
  }
};
