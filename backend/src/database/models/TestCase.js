const mongoose = require("mongoose");

const testCaseSchema = new mongoose.Schema({
  challenge_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Challenge",
    required: true,
  },
  input_data: { type: String, required: true },
  expected_output_data: { type: String, required: true },
  hidden: { type: Boolean, default: false } // Ajout de l'attribut hidden
});

module.exports = mongoose.model("TestCase", testCaseSchema);