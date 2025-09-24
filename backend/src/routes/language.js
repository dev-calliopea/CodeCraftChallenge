const express = require('express');
const judge0Api = require('../utils/judge0Api');
const router = express.Router();

// GET /languages - Liste des langages actifs
router.get('/', async (req, res) => {
    try {
        const response = await judge0Api.get('/languages');
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: error.message, details: error.response?.data });
    }
});

// GET /languages/:id - Détail d'un langage par ID
router.get('/:id', async (req, res) => {
    try {
        const response = await judge0Api.get(`/languages/${req.params.id}`);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: error.message, details: error.response?.data });
    }
});

// GET /languages/all - Langages actifs et archivés
router.get('/all', async (req, res) => {
    try {
        const response = await judge0Api.get('/languages/all');
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: error.message, details: error.response?.data });
    }
});

module.exports = router;