const express = require('express');
const judge0Api = require('../utils/judge0Api');
const Challenge = require('../database/models/Challenge');
const TestCase = require('../database/models/TestCase');
const Submission = require('../database/models/Submissions'); // <-- Ajout
const { requireSelfOrAdmin } = require('../utils/authMiddleware');
const { mapJudge0Status } = require('../utils/judge0Utils');
const router = express.Router();

// Submit code
router.post('/', async (req, res) => {
    const { source_code, language_id, challenge_id } = req.body;
    // À adapter selon ton auth : ici on suppose req.user existe
    const user_id = req.user.userId ;
    if (!user_id) {
        return res.status(401).json({ error: "User not authenticated" });
    }
    // Recupere le challenge et ses test cases
    const challenge = await Challenge.findById(challenge_id);
    const testCases = await TestCase.find({ challenge_id });

    try {
        const results = [];
        let overallStatus = "Accepted";
        let judge0Error = null;
        let totalExecutionTime = 0;
        let totalMemoryUsed = 0;

        for (let i = 0; i < testCases.length; i++) {
            const testCase = testCases[i];
            const stdin_b64 = Buffer.from(testCase.input_data || '', 'utf-8').toString('base64');
            const response = await judge0Api.post('/submissions?base64_encoded=true&wait=true&fields=*', {
                source_code,
                language_id,
                stdin: stdin_b64
            });

            const { result, error, shouldBreak } = mapJudge0Status(response, testCase.expected_output_data);

            if (result === "Compilation Error") {
                overallStatus = "Compilation Error";
                judge0Error = error;
            } else if (result === "Runtime Error") {
                if (overallStatus === "Accepted") overallStatus = "Runtime Error";
                judge0Error = error;
            } else if (result === "Time Limit Exceeded") {
                if (overallStatus === "Accepted") overallStatus = "Time Limit Exceeded";
                judge0Error = error;
            } else if (result === "Wrong Answer" && overallStatus === "Accepted") {
                overallStatus = "Wrong Answer";
            }

            totalExecutionTime += Number(response.data.time) || 0;
            totalMemoryUsed += Number(response.data.memory) || 0;

            // Pour les test cases cachés, ne montre pas les détails si Accepted, et masque input/output si Failed
            if (testCase.hidden) {
                if (result !== "Accepted") {
                    results.push({
                        result,
                        hidden: true,
                        message: `Failed on hidden test case #${i + 1}`
                    });
                }
                // Si Accepted et hidden, on ne push rien (on ne révèle pas l'existence du test)
            } else {
                results.push({
                    result,
                    judge0MemoryUsage: response.data.memory,
                    judge0ExecutionTime: response.data.time,
                    input: testCase.input_data,
                    expected: testCase.expected_output_data,
                    output: response.data.stdout ? Buffer.from(response.data.stdout, 'base64').toString('utf-8').trim() : null,
                    hidden: false
                });
            }

            if (shouldBreak) break;
        }

        // Création de la soumission en base
        const submission = await Submission.create({
            user_id,
            challengeId: challenge._id,
            challengeTitle: challenge.title,
            language: language_id,
            status: overallStatus,
            submittedAt: new Date(),
            score: overallStatus === "Accepted" ? challenge.points : 0,
            executionTime: totalExecutionTime,
            memoryUsed: totalMemoryUsed
        });

        // Si la soumission est acceptée, ajoute les points et le challenge à l'utilisateur (si pas déjà fait)
        if (overallStatus === "Accepted") {
            const user = await require('../database/models/User').findById(user_id);
            if (user && !user.solvedChallengeIds.includes(challenge._id)) {
                user.solvedChallengeIds.push(challenge._id);
                user.totalPoints += challenge.points;
                await user.save();
            }
        }

        res.json({ overallStatus, judge0Error, results, submissionId: submission._id });
    } catch (error) {
        res.status(500).json({ error: error.message, details: error.response?.data });
    }
});


// GET all submissions (filtrage, tri, pagination)
router.get('/', async (req, res) => {
    try {
        const filter = {};
        if (req.query.user_id) filter.user_id = req.query.user_id;
        if (req.query.challengeId) filter.challengeId = req.query.challengeId;

        // Pagination
        const limit = parseInt(req.query.limit, 10) || 20; // 20 par défaut
        const skip = parseInt(req.query.skip, 10) || 0;

        // Tri par date de soumission (plus récentes d'abord)
        const submissions = await Submission.find(filter)
            .sort({ submittedAt: -1 })
            .skip(skip)
            .limit(limit);

        // Nombre total pour la pagination
        const total = await Submission.countDocuments(filter);

        res.json({
            submissions,
            total,
            limit,
            skip
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET one submission by id
router.get('/:id', async (req, res) => {
    try {
        const submission = await Submission.findById(req.params.id);
        if (!submission) return res.status(404).json({ error: "Submission not found" });
        res.json(submission);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE a submission (only self or admin)
router.delete('/:id', requireSelfOrAdmin, async (req, res) => {
    try {
        const submission = await Submission.findByIdAndDelete(req.params.id);
        if (!submission) return res.status(404).json({ error: "Submission not found" });
        res.json({ message: "Submission deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


module.exports = router;