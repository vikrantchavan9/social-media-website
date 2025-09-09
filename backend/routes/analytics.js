import express from "express";
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    dailyActiveUsers: 342,
    totalPosts: 3582,
    totalUsers: 1245,
    growthRate: "5% this week",
  });
});

export default router;
