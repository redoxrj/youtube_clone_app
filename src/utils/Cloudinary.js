import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs'
import CustomError from './CustomError.js';
import dotenv from 'dotenv'

dotenv.config({path:"./.env"})

// console.log("1",process.env.CLOUDINARY_API_KEY,);

// console.log(process.env.CLOUDINARY_CLOUD_NAME);
// console.log(process.env.CLOUDINARY_API_KEY);
// console.log(process.env.CLOUDINARY_API_SECRET);

cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET 
    });

//     // Test function to verify Cloudinary connection
// const testCloudinaryConnection = async () => {
//     try {
//         const result = await cloudinary.api.ping();
//         console.log("✓ Cloudinary connection successful:", result);
//         return true;
//     } catch (error) {
//         console.log("✗ Cloudinary connection failed:", error);
//         return false;
//     }
// };

// // Run the test
// testCloudinaryConnection();

    // the goal is to save user uplloaded file save in local server path and send that local filePath to cloudimary to save and once done, delete from server that file
const cloudinaryUpload = async(localFilePath)=>{
    try {
    
        if(!localFilePath) return null        
        const result= await cloudinary.uploader.upload(localFilePath,{resource_type:'auto'}) // let cloudinary detect it by itself
        // console.log(result);
        
        // console.log('File Uplaoded Successfully on cloduinay!');
        fs.unlinkSync(localFilePath)
        return result
        
    } catch (error) {
        console.log(error);
        
        fs.unlinkSync(localFilePath)//supposing in caseofupload error keep it inlogs then commit this
        throw new CustomError(500,error.message)
        
    }
}

export default cloudinaryUpload