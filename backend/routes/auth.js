import express from "express";
const router = express.Router();

const adminUser = {
  username: "admin",
  password: "password123"
};

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === adminUser.username && password === adminUser.password) {
    res.json({ success: true, message: "Login successful", token: "fake-jwt-token" });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});

export default router;
