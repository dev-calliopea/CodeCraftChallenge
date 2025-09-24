const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const routes = require('./routes');
const Challenge = require('./database/models/Challenge');
const User = require('./database/models/User');
const bcrypt = require('bcryptjs');
const path = require('path');
const { loadInitialChallengesAndTestCases, loadInitialUsers } = require('./database/seeders');
const app = express();
const PORT = process.env.BACKEND_PORT || 4000;

// Middleware
// Configuration CORS complète pour permettre l'accès depuis n'importe quelle origine
app.use(cors({
  origin: '*', // Permet toutes les origines
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose.connect(process.env.BACKEND_DB_URL || "mongodb://mongo_user:test123@mongo:27017/codecraft?authSource=admin")
    .then(async () => {
        console.log('MongoDB connected');
        // Seed Challenges si vide
        const challengeCount = await Challenge.countDocuments();
        if (challengeCount === 0) {
            await loadInitialChallengesAndTestCases();
        }
        // Seed Users si vide
        const userCount = await User.countDocuments();
        if (userCount === 0) {
            await loadInitialUsers();
        }
    })
    .catch(err => console.error('MongoDB connection error:', err));

// Middleware supplementaire pour les en-têtes CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS, PATCH');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, Accept');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Set up routes
app.use('/api', routes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});