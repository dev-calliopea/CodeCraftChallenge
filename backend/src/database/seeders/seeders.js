async function seedModel(Model, dataArray) {
    try {
        // Supprime tous les documents existants du modèle
        await Model.deleteMany({});
        // Insère les nouveaux documents
        const inserted = await Model.insertMany(dataArray);
        console.log(`Seeded ${inserted.length} documents into ${Model.modelName}`);
        return inserted;
    } catch (err) {
        console.error(`Error seeding ${Model.modelName}:`, err);
        throw err;
    }
}

module.exports = { seedModel };