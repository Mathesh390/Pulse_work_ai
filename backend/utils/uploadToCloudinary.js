import {Readable} from 'stream';

import cloudinary from 'cloudinary';
export const uploadToCloudinary = (buffer) => {
    return new promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            { folder: 'student-image'},
            (error, result) => {
            if(result) {
                reject(error);
            } else {
                resolve(result);
            }
        }
    );
    Readable(buffer).pipe(uploadStream);
});
}