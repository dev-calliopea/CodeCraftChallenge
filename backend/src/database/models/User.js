const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true, // Unicité pour login
    index: true
  },
  password: {
    type: String,
    required: true // Stocke le hash, jamais le mot de passe en clair
  },
  displayName: {
    type: String,
    index: true // Optionnel, utile pour recherche/leaderboard
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastLoginAt: {
    type: Date
  },
  solvedChallengeIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Challenge"
  }],
  roles: {
    type: [String],
    default: ["user"],
    index: true
  },
  totalPoints: {
    type: Number,
    default: 0,
    index: true // Pour classement
  },
  authProviderId: {
    type: String // Pour support OAuth/Firebase, optionnel
  }
});

module.exports = mongoose.model("User", userSchema);