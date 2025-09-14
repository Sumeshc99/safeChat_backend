import { Request, Response } from "express";
import Message from "../models/Message";

export const sendMessage = async (req: Request, res: Response) => {
  const { receiver, text } = req.body;
  const msg = await Message.create({
    sender: (req as any).user.id,
    receiver,
    text,
  });
  res.json(msg);
};

export const getMessages = async (req: Request, res: Response) => {
  const { userId } = req.params;
  const messages = await Message.find({
    $or: [
      { sender: (req as any).user.id, receiver: userId },
      { sender: userId, receiver: (req as any).user.id },
    ],
  }).sort({ createdAt: 1 });
  res.json(messages);
};
