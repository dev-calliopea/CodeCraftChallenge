const express = require('express');
const db = require('../utils/db');
const Challenge = require('../database/models/Challenge');
const router = express.Router();

// GET /api/challenges avec pagination
router.get('/', async (req, res) => {
    try {
        const limit = parseInt(req.query.limit, 10) || 20;
        const skip = parseInt(req.query.skip, 10) || 0;

        const challenges = await Challenge.find()
            .skip(skip)
            .limit(limit);

        const total = await Challenge.countDocuments();

        res.json({
            challenges,
            total,
            limit,
            skip
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /api/challenges/:id
router.get('/:id', async (req, res) => {
    try {
        const challenge = await db.findById(Challenge, req.params.id);
        if (!challenge) {
            return res.status(404).json({ error: 'Challenge not found' });
        }
        res.json(challenge);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /api/challenges - Creer un challenge
router.post('/', async (req, res) => {
    try {
        const challenge = await db.create(Challenge, req.body);
        res.status(201).json(challenge);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT /api/challenges/:id - Modifier un challenge
router.put('/:id', async (req, res) => {
    try {
        const updated = await db.updateById(Challenge, req.params.id, req.body);
        if (!updated) {
            return res.status(404).json({ error: 'Challenge not found' });
        }
        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE /api/challenges/:id - Supprimer un challenge
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await db.deleteById(Challenge, req.params.id);
        if (!deleted) {
            return res.status(404).json({ error: 'Challenge not found' });
        }
        res.json({ message: 'Challenge deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;