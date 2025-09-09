import express from "express";
import Friendship from "../models/Friendship.js";

const router = express.Router();

// Send friend request
router.post("/", async (req, res) => {
  const { requester, recipient } = req.body;
  const friendship = new Friendship({ requester, recipient });
  await friendship.save();
  res.json(friendship);
});

// Accept/Reject friend request
router.put("/:id", async (req, res) => {
  const { status } = req.body;
  const updated = await Friendship.findByIdAndUpdate(req.params.id, { status }, { new: true });
  res.json(updated);
});

// Get all friendships
router.get("/", async (req, res) => {
  const friendships = await Friendship.find().populate("requester recipient");
  res.json(friendships);
});

export default router;
