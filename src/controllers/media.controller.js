import { uploadImage, deleteImage } from "../services/cloudinary.service.js";

const allowedFolders = new Set([
  "portfolio",
  "portfolio/projects",
  "portfolio/profile",
  "portfolio/general",
  "portfolio/case-studies",
  "portfolio/case-studies/dxm-india",
  "portfolio/case-studies/vengeance-house",
  "portfolio/case-studies/product-experiments",
]);

const isValidFolder = (folder) => {
  if (typeof folder !== "string") {
    return false;
  }

  if (allowedFolders.has(folder)) {
    return true;
  }

  const caseStudyFolderPattern =
    /^portfolio\/case-studies\/[a-z0-9]+(?:-[a-z0-9]+)*$/;

  return caseStudyFolderPattern.test(folder);
};

const isValidPublicId = (publicId) => {
  if (typeof publicId !== "string") {
    return false;
  }

  const normalizedPublicId = publicId.trim();

  if (!normalizedPublicId.startsWith("portfolio/")) {
    return false;
  }

  // Reject traversal, empty segments and unexpected characters.
  const segments = normalizedPublicId.split("/");

  if (segments.length < 2) {
    return false;
  }

  return segments.every((segment) => /^[a-zA-Z0-9_-]+$/.test(segment));
};

// Upload image
export const uploadMedia = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image to upload",
      });
    }

    const folder = req.body.folder || "portfolio/general";

    if (!isValidFolder(folder)) {
      return res.status(400).json({
        success: false,
        message: "Invalid upload folder",
      });
    }

    const image = await uploadImage(req.file.buffer, {
      folder,
    });

    return res.status(201).json({
      success: true,
      message: "Image uploaded successfully",
      data: {
        image,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Delete image
export const deleteMedia = async (req, res, next) => {
  try {
    const { publicId } = req.body || {};

    if (!isValidPublicId(publicId)) {
      return res.status(400).json({
        success: false,
        message: "A valid portfolio image public ID is required",
      });
    }

    const normalizedPublicId = publicId.trim();

    const result = await deleteImage(normalizedPublicId);

    if (result.result !== "ok" && result.result !== "not found") {
      return res.status(400).json({
        success: false,
        message: "Unable to delete image",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        result.result === "not found"
          ? "Image was not found"
          : "Image deleted successfully",
      data: {
        publicId: normalizedPublicId,
        result: result.result,
      },
    });
  } catch (error) {
    next(error);
  }
};
