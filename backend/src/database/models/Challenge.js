const mongoose = require("mongoose");

const challengeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  input_format: String,
  output_format: String,
  example_input: String,
  example_output: String,
  points: { type: Number, default: 1 },
});

module.exports = mongoose.model("Challenge", challengeSchema);