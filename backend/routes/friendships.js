import express from "express";
const router = express.Router();

let friendRequests = [
  { id: 1, from: "Charlie", to: "Alice", status: "pending" },
  { id: 2, from: "Diana", to: "Bob", status: "pending" },
];

// Get all friend requests
router.get("/", (req, res) => res.json(friendRequests));

router.put("/:id/accept", (req, res) => {
  const reqItem = friendRequests.find(r => r.id == req.params.id);
  if (!reqItem) return res.status(404).json({ msg: "Request not found" });
  reqItem.status = "accepted";
  res.json(reqItem);
});

// Deny request
router.put("/:id/deny", (req, res) => {
  const reqItem = friendRequests.find(r => r.id == req.params.id);
  if (!reqItem) return res.status(404).json({ msg: "Request not found" });
  reqItem.status = "denied";
  res.json(reqItem);
});

export default router;
