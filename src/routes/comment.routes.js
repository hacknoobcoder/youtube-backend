import { Router } from "express";
import { jwtVerify } from "../middlewares/auth.middleware.js";
import { addComment, deleteComment, getVideoComments, updateComment } from "../controllers/comments.controller.js";

const router = Router();

router.use(jwtVerify)


router.get("/:videoId",getVideoComments)
router.post("/:videoId",addComment);
router.delete("/c/:commentId",deleteComment)
router.patch("/c/:commentId",updateComment);

export default router;