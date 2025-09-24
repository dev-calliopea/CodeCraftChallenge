const express = require('express');
const submitRoutes = require('./submission');
const languageRoutes = require('./language');
const challengeRoutes = require('./challenge');
const testCaseRoutes = require('./testCase');
const authenticationRoutes = require('./authentication');
const userRoutes = require('./users');
const { authGuard } = require('../utils/authMiddleware');

const router = express.Router();

router.use('/submissions', authGuard, submitRoutes);
router.use('/languages', languageRoutes);
router.use('/challenges', challengeRoutes);
router.use('/testCase', testCaseRoutes);
router.use('/auth', authenticationRoutes);
router.use('/users', userRoutes);

module.exports = router;