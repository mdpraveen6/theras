import { Router } from "express";
import { sendChatMessage } from "../controllers/chatController.js";
import { createRateLimiter } from "../middleware/rateLimiter.js";

const router = Router();

// 30 chat messages per IP per 5 minutes.
const chatRateLimiter = createRateLimiter({
  windowMs: 5 * 60 * 1000,
  max: 30,
});

router.post("/", chatRateLimiter, sendChatMessage);

export default router;
