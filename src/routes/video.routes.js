import { Router } from "express";
import { deleteVideo, getAllVideos, getVideoById, publishAVideo, togglePublishStatus, updateVideo } from "../controllers/video.controllers.js";
import { jwtVerify } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";


const router = Router()

router.use(jwtVerify);

router.get("/",getAllVideos)

    router.post("/publish-video",
        upload.fields([
            {
                name : "videoFile",
                maxCount : 1,
            },
            {
                name : "thumbnail",
                maxCount : 1
            }
        ]),
    publishAVideo)

    router.get("/:videoId",getVideoById)
    router.delete("/:videoId",deleteVideo)
    router.patch("/:videoId",
    upload.single("thumbnail"),updateVideo)

router.patch("/toggle/publish/:videoId",togglePublishStatus);

    export default router;