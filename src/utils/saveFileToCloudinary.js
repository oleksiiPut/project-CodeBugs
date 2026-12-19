import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  secure: true,
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

function uploadStreamToCloudary(buffer, options) {
    return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      options,
      (error, result) => {
        if (error) {
          return reject(error);
        }
        resolve(result);
      },
    );

    uploadStream.end(buffer);
  });
}

export async function saveFileToCloudinary(buffer, userId) {
  return uploadStreamToCloudary(buffer, {
    folder: 'codebugs/avatars',
    public_id: `avatar_${userId}`,
    resource_type: 'image',
    overwrite: true,
    unique_filename: false,
    transformation: [
      { width: 500, height: 500, crop: 'fill', gravity: 'auto' },
      { fetch_format: 'auto', quality: 'auto' },
    ],
  });
}

export async function saveArticleCoverToCloudinary(buffer) {
  return uploadStreamToCloudary(buffer, {
    folder: 'codebugs/articleCovers',
    resource_type: 'image',
    unique_filename: true,
    transformation: [
      { width: 1200, crop: 'limit' },
      { fetch_format: 'auto', quality: 'auto' },
    ],
  });
}
