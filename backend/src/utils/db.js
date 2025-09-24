const mongoose = require('mongoose');

// Exemple de fonction pour récupérer tous les documents d'un modèle
async function findAll(Model, filter = {}) {
    return await Model.find(filter);
}

// Exemple de fonction pour récupérer un document par ID
async function findById(Model, id) {
    return await Model.findById(id);
}

// Exemple de fonction pour créer un document
async function create(Model, data) {
    return await Model.create(data);
}

// Exemple de fonction pour mettre à jour un document
async function updateById(Model, id, data) {
    return await Model.findByIdAndUpdate(id, data, { new: true });
}

// Exemple de fonction pour supprimer un document
async function deleteById(Model, id) {
    return await Model.findByIdAndDelete(id);
}

module.exports = {
    findAll,
    findById,
    create,
    updateById,
    deleteById
};