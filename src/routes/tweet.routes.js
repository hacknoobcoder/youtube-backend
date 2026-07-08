import { Router } from "express";
import { jwtVerify } from "../middlewares/auth.middleware.js";
import { createTweet, deleteTweet, getUserTweets, updateTweet } from "../controllers/tweets.controller.js";


const router = Router();

router.use(jwtVerify);

router.post("/",createTweet);
router.get("/user/:userId",getUserTweets);
router.patch("/:tweetId",updateTweet);
router.delete("/:tweetId",deleteTweet);


export default router;