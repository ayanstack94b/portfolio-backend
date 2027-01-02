import mongoose from "mongoose";

import Enquiry from "../models/Enquiry.js";
import sendEnquiryNotification from "../services/email.service.js";

export const submitEnquiry = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    const enquiry = await Enquiry.create({
      name,
      email,
      subject,
      message,
    });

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

export const getEnquiries = async (req, res, next) => {
  try {
    const requestedLimit = Number.parseInt(req.query.limit, 10);
    const limit =
      Number.isInteger(requestedLimit) && requestedLimit > 0
        ? Math.min(requestedLimit, 100)
        : 50;

    const enquiries = await Enquiry.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    return res.status(200).json({
      success: true,
      message: "Enquiries fetched successfully",
      data: { enquiries },
    });
  } catch (error) {
    next(error);
  }
};

export const markEnquiryAsRead = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry ID",
      });
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      id,
      { status: "read" },
      { new: true, runValidators: true },
    );

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Enquiry marked as read",
      data: { enquiry },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteEnquiry = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry ID",
      });
    }

    const enquiry = await Enquiry.findByIdAndDelete(id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
