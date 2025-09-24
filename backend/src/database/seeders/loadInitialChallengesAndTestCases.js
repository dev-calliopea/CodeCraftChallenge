const mongoose = require("mongoose");
const Challenge = require("../models/Challenge");
const TestCase = require("../models/TestCase");

async function loadInitialChallengesAndTestCases() {
  // Challenge 1 : Somme de deux nombres (facile)
  const challenge1 = await Challenge.create({
    title: "Somme de deux nombres",
    description: "écrire un programme qui additionne deux entiers.",
    input_format: "2 entiers a et b",
    output_format: "la somme a + b",
    example_input: "3 4",
    example_output: "7",
    points: 1 // Facile
  });

  await TestCase.insertMany([
    {
      challenge_id: challenge1._id,
      input_data: "1 2",
      expected_output_data: "3",
    },
    {
      challenge_id: challenge1._id,
      input_data: "5 10",
      expected_output_data: "15",
    },
    // Hidden test cases
    {
      challenge_id: challenge1._id,
      input_data: "100 200",
      expected_output_data: "300",
      hidden: true
    },
    {
      challenge_id: challenge1._id,
      input_data: "-5 8",
      expected_output_data: "3",
      hidden: true
    },
  ]);

  // Challenge 2 : Vérifier une anagramme (moyen)
  const challenge2 = await Challenge.create({
    title: "Vérifier une anagramme",
    description: "Écrire une fonction qui prend deux chaînes de caractères et retourne True si ce sont des anagrammes (mêmes lettres, ordre différent), sinon False. Les majuscules/minuscules doivent être ignorées.",
    input_format: "string s1, string s2",
    output_format: "bool",
    example_input: "listen, silent",
    example_output: "true",
    points: 3 // Moyen
  });

  await TestCase.insertMany([
    {
      challenge_id: challenge2._id,
      input_data: "listen, silent",
      expected_output_data: "true",
    },
    {
      challenge_id: challenge2._id,
      input_data: "hello, olelh",
      expected_output_data: "true",
    },
    {
      challenge_id: challenge2._id,
      input_data: "test, tost",
      expected_output_data: "false",
    },
    // Hidden test cases
    {
      challenge_id: challenge2._id,
      input_data: "Dormitory, DirtyRoom",
      expected_output_data: "true",
      hidden: true
    },
    {
      challenge_id: challenge2._id,
      input_data: "Apple, Pabble",
      expected_output_data: "false",
      hidden: true
    },
  ]);

  // Challenge 3 : Somme des chiffres pairs (difficile)
  const challenge3 = await Challenge.create({
    title: "Somme des chiffres pairs",
    description: "Écrire une fonction qui prend un entier positif et retourne la somme de ses chiffres pairs.",
    input_format: "int n",
    output_format: "int",
    example_input: "123456",
    example_output: "12",
    points: 5 // Difficile
  });

  await TestCase.insertMany([
    {
      challenge_id: challenge3._id,
      input_data: "123456",
      expected_output_data: "12",
    },
    {
      challenge_id: challenge3._id,
      input_data: "13579",
      expected_output_data: "0",
    },
    {
      challenge_id: challenge3._id,
      input_data: "0",
      expected_output_data: "0",
    },
    // Hidden test cases
    {
      challenge_id: challenge3._id,
      input_data: "24680",
      expected_output_data: "20",
      hidden: true
    },
    {
      challenge_id: challenge3._id,
      input_data: "222222",
      expected_output_data: "12",
      hidden: true
    },
  ]);

  console.log("Données Challenges et TestCases chargées");
}

// Si lance directement : gere la connexion/deconnexion
if (require.main === module) {
  mongoose.connect(process.env.BACKEND_DB_URL || "mongodb://mongo_user:test123@mongo:27017/codecraft?authSource=admin")
    .then(() => loadInitialChallengesAndTestCases())
    .then(() => mongoose.disconnect())
    .catch((err) => {
      console.error("Erreur :", err);
      mongoose.disconnect();
    });
}

module.exports = { loadInitialChallengesAndTestCases };