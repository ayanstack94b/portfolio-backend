import multer from "multer";

const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
    files: 1,
  },

  fileFilter: (req, file, callback) => {
    if (!allowedMimeTypes.has(file.mimetype)) {
      const error = new Error(
        "Only JPEG, PNG, WebP and AVIF images are allowed",
      );

      error.status = 415;
      return callback(error);
    }

    callback(null, true);
  },
});

export const uploadSingleImage = (req, res, next) => {
  upload.single("image")(req, res, (error) => {
    if (!error) {
      return next();
    }

    if (error instanceof multer.MulterError) {
      const isFileTooLarge = error.code === "LIMIT_FILE_SIZE";

      return res.status(isFileTooLarge ? 413 : 400).json({
        success: false,
        message: isFileTooLarge
          ? "Image size cannot exceed 5 MB"
          : "Invalid file upload",
      });
    }

    return res.status(error.status || 400).json({
      success: false,
      message: error.message || "Image upload failed",
    });
  });
};
