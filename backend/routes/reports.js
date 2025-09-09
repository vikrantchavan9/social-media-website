import express from "express";
const router = express.Router();

let reports = [
  { id: 1, user: "Alice", issue: "Inappropriate content" },
  { id: 2, user: "Bob", issue: "Spam" },
];

// Get all reports
router.get("/", (req, res) => res.json(reports));

// Warn user
router.put("/:id/warn", (req, res) => {
  const report = reports.find(r => r.id == req.params.id);
  if (!report) return res.status(404).json({ msg: "Report not found" });
  res.json({ msg: `User ${report.user} has been warned.` });
});

// Ban user
router.put("/:id/ban", (req, res) => {
  const report = reports.find(r => r.id == req.params.id);
  if (!report) return res.status(404).json({ msg: "Report not found" });
  res.json({ msg: `User ${report.user} has been banned.` });
});

// Dismiss report
router.delete("/:id", (req, res) => {
  reports = reports.filter(r => r.id != req.params.id);
  res.json({ msg: "Report dismissed" });
});

export default router;
