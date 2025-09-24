const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  challengeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Challenge",
    required: true
  },
  challengeTitle: {
    type: String,
    required: true
  },
  language: {
    type: String, // ou Number si tu utilises languageId
    required: true
  },
  status: {
    type: String,
    required: true
  },
  submittedAt: {
    type: Date,
    default: Date.now
  },
  score: {
    type: Number
  },
  executionTime: {
    type: Number // ou String selon ce que tu stockes
  },
  memoryUsed: {
    type: Number // ou String selon ce que tu stockes
  }
});

module.exports = mongoose.model("Submission", submissionSchema);