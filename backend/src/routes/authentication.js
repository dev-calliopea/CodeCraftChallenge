const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../database/models/User');
const router = express.Router();
const { authGuard } = require('../utils/authMiddleware');

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret"; // À sécuriser en prod

// Register
router.post('/register', async (req, res) => {
  const { email, password, displayName } = req.body;
  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "Email already in use" });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hash, displayName });
    res.status(201).json({ message: "User created", userId: user._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ error: "Invalid credentials" });

    // Génère un token JWT
    const token = jwt.sign({ userId: user._id, roles: user.roles }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, userId: user._id, displayName: user.displayName, roles: user.roles });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get current user info (protected route)
router.get('/me', authGuard, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;