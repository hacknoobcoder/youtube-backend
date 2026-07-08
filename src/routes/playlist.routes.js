import { Router } from "express";
import { createPlaylist,getPlaylistById,updatePlaylist,deletePlaylist,addVideoToPlaylist, removeVideoFromPlaylist,getUserPlaylists } from "../controllers/playlist.controllers.js";
import { jwtVerify } from "../middlewares/auth.middleware.js";

const router = Router()
router.use(jwtVerify);

router.post("/",createPlaylist)

router.get("/:playlistId",getPlaylistById)
    
    router.patch("/:plalistId",updatePlaylist)
    router.delete("/:plalistId",deletePlaylist);

router.route("/add/:videoId/:playlistId").patch(addVideoToPlaylist);
router.route("/remove/:videoId/:playlistId").patch(removeVideoFromPlaylist);

router.route("/user/:userId").get(getUserPlaylists);


export default router;