import cloudinary from "../config/cloudinary.js";
import fs from "fs/promises";

const uploadToCloudinary = async(filePath) => {
    try {
      if (!filePath) return null;
      const response = await cloudinary.uploader.upload(filePath, {
        folder: "mern-users",
        resource_type: "auto",
      });
      //file has been uploaded successful
      console.log("File is uploaded on cloudinary");
      console.log("Response : ", response);
      console.log("Response url : ", response.url);
      console.log("Response secure url : ", response.secure_url);
      return response;
    } catch (error) {
      throw error;
    } finally {
      await fs.unlink(filePath).catch(() => {});
    }
}
export default uploadToCloudinary;
