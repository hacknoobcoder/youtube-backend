import { Router } from "express";

import { jwtVerify } from "../middlewares/auth.middleware.js";
import { getSubscribedChannels, getUserChannelSubscribers, toggleSubscription } from "../controllers/subscription.controller.js";
const router = Router()
router.use(jwtVerify);

router.get("/c/:channelId",getSubscribedChannels)
router.post("/c/:channelId",toggleSubscription);

router.get("/u/:subscriberId",getUserChannelSubscribers);

export default router;