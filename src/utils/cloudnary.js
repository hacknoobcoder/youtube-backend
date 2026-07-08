        import { v2 as cloudinary } from 'cloudinary';
        import fs from "fs"
        // Configuration
        cloudinary.config({ 
            cloud_name: process.env.CLOUDNARY_NAME, 
            api_key: process.env.API_KEY, 
            api_secret: process.env.SECRET_KEY // Click 'View API Keys' above to copy your API secret
        });



        const uploadOnCloudnary = async(loacalFilePath)=>{
            try {
                if(!loacalFilePath)return null
                // upload the file on cloudnary

                const response = await cloudinary.uploader.upload(loacalFilePath,{
                    resource_type : "auto"
                })
                // console.log("file was uploaded in cloudnary",
                // response.url)
                fs.unlinkSync(loacalFilePath)
                return response
            } catch (error) {
                fs.unlinkSync(loacalFilePath)
                return null;
                
            }
        }

cloudinary.uploader.upload('https://res.cloudinary.com/demo/image/upload/getting-started/shoes.jpg', {
            public_id: 'shoes',})

            export {uploadOnCloudnary}