import cloudinary from "../config/cloudinary.js";

export function uploadImage(buffer, options = {}) {
  return new Promise((resolve, reject) => {
    if (!Buffer.isBuffer(buffer)) {
      return reject(new Error("A valid image buffer is required"));
    }

    const uploadOptions = {
      folder: options.folder || "portfolio",
      resource_type: "image",
      ...options,
    };

    const uploadStream = cloudinary.uploader.upload_stream(
      uploadOptions,
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve({
          publicId: result.public_id,
          secureUrl: result.secure_url,
          format: result.format,
          width: result.width,
          height: result.height,
          bytes: result.bytes,
        });
      },
    );

    uploadStream.end(buffer);
  });
}

export async function deleteImage(publicId) {
  if (!publicId || typeof publicId !== "string") {
    throw new Error("A valid Cloudinary public ID is required");
  }

  const result = await cloudinary.uploader.destroy(publicId, {
    resource_type: "image",
    invalidate: true,
  });

  return result;
}
