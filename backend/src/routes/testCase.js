const express = require('express');
const db = require('../utils/db');
const TestCase = require('../database/models/TestCase'); // Assurez-vous que le chemin est correct
const router = express.Router();

// Récupérer tous les test cases avec pagination
router.get('/', async (req, res) => {
    try {
        const limit = parseInt(req.query.limit, 10) || 20;
        const skip = parseInt(req.query.skip, 10) || 0;

        const testCases = await TestCase.find()
            .skip(skip)
            .limit(limit);

        const total = await TestCase.countDocuments();

        res.json({
            testCases,
            total,
            limit,
            skip
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Récupérer un test case par ID
router.get('/:id', async (req, res) => {
    try {
        const testCase = await db.findById(TestCase, req.params.id);
        if (!testCase) return res.status(404).json({ error: 'TestCase not found' });
        res.json(testCase);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Créer un test case
router.post('/', async (req, res) => {
    try {
        const newTestCase = await db.create(TestCase, req.body);
        res.status(201).json(newTestCase);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Mettre à jour un test case
router.put('/:id', async (req, res) => {
    try {
        const updated = await db.updateById(TestCase, req.params.id, req.body);
        if (!updated) return res.status(404).json({ error: 'TestCase not found' });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Supprimer un test case
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await db.deleteById(TestCase, req.params.id);
        if (!deleted) return res.status(404).json({ error: 'TestCase not found' });
        res.json({ message: 'TestCase deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;