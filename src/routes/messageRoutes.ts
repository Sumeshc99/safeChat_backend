import { Router } from "express";
import { sendMessage, getMessages } from "../controllers/messageController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

/**
 * @openapi
 * /messages:
 *   post:
 *     summary: Send a new message
 *     tags:
 *       - Messages
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               receiver:
 *                 type: string
 *               text:
 *                 type: string
 *     responses:
 *       200:
 *         description: Message sent successfully
 */
router.post("/", authMiddleware, sendMessage);

/**
 * @openapi
 * /messages/{userId}:
 *   get:
 *     summary: Get conversation between current user and another user
 *     tags:
 *       - Messages
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Array of messages
 */
router.get("/:userId", authMiddleware, getMessages);

export default router;
