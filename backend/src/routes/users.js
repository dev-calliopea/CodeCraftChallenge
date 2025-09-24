const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../database/models/User');
const { requireAdmin, requireSelfOrAdmin, authGuard } = require('../utils/authMiddleware');
const router = express.Router();

// CREATE - Register a new user
router.post('/',authGuard, requireAdmin, async (req, res) => {
    try {
        const { email, password, displayName } = req.body;
        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ error: "Email already in use" });

        const hash = await bcrypt.hash(password, 10);
        const user = await User.create({ email, password: hash, displayName });
        res.status(201).json({ message: "User created", userId: user._id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ - Get all users (admin only in real app)
router.get('/',authGuard, async (req, res) => {
    try {
        const limit = parseInt(req.query.limit, 10) || 20;
        const skip = parseInt(req.query.skip, 10) || 0;
        const users = await User.find()
            .select('-password')
            .skip(skip)
            .limit(limit);
        const total = await User.countDocuments();
        res.json({ users, total, limit, skip });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// LEADERBOARD - Classement des utilisateurs par totalPoints (du plus élevé au plus faible)
router.get('/leaderboard', async (req, res) => {
    try {
        const limit = parseInt(req.query.limit, 10) || 20;
        const skip = parseInt(req.query.skip, 10) || 0;
        const users = await User.find()
            .select('-password')
            .sort({ totalPoints: -1 })
            .skip(skip)
            .limit(limit);
        const total = await User.countDocuments();
        res.json({ users, total, limit, skip });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ - Get one user by ID
router.get('/:id',authGuard, async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) return res.status(404).json({ error: "User not found" });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE - Update user by ID
router.put('/:id',authGuard, requireSelfOrAdmin, async (req, res) => {
    try {
        const updates = { ...req.body };
        if (updates.password) {
            updates.password = await bcrypt.hash(updates.password, 10);
        }
        const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select('-password');
        if (!user) return res.status(404).json({ error: "User not found" });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE - Delete user by ID
router.delete('/:id',authGuard, requireSelfOrAdmin, async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({ error: "User not found" });
        res.json({ message: "User deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// FIND user by displayName or email
router.get('/find/by-identity/:identity',authGuard, async (req, res) => {
    const { identity } = req.params;
    try {
        // Cherche d'abord par displayName
        let user = await User.findOne({ displayName: identity }).select('-password');
        if (!user) {
            // Si pas trouvé, cherche par email
            user = await User.findOne({ email: identity }).select('-password');
        }
        if (!user) {
            return res.status(404).json({ error: "Utilisateur introuvable" });
        }
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


module.exports = router;