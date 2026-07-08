import { Router } from "express";
import {changeCurrentPassword,
    getCuurentUser, 
    getUserChannelProfile, 
    getWatchHistary, 
    loginUser, 
    logOutUser, 
    refreshAccessToken, 
    registerUser, 
    updateAccountDetails, 
    updateUserAvatar, 
    updateUserCoverImg} from "../controllers/user.controllers.js";

import { upload } from "../middlewares/multer.middleware.js";
import {jwtVerify} from "../middlewares/auth.middleware.js"
// routes use for processing your request And providing response to controller 

const router = Router()

    router.post("/register",
        upload.fields([
            {
                name : "avatar",
                maxCount : 1,
            },
            {
                name : "coverImg",
                maxCount : 1
            }
        ]),
        registerUser)
        // 

        router.post("/login",loginUser)

        // router.route("/logout").post(jwtVerify,logOutUser)
// Secured routes
        router.post("/logout",jwtVerify,logOutUser)
        router.post("/refresh-token",refreshAccessToken)
        router.post("/password-change",jwtVerify,changeCurrentPassword)
        router.get("/current-user",jwtVerify,getCuurentUser)
        router.patch("/update-account",jwtVerify,updateAccountDetails)
        router.patch("/avatar",jwtVerify,upload.single("avatar"),updateUserAvatar)
        router.patch("/cover-img",jwtVerify,upload.single("coverImg"),updateUserCoverImg)
        router.get("/c/:username",jwtVerify,getUserChannelProfile)
        router.get("/history",jwtVerify,getWatchHistary)

export default router ;