const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../app'); // adapte le chemin si besoin
const Challenge = require('../../database/models/Challenge');

describe('Challenge routes', () => {
  let challengeId;

  beforeAll(async () => {
    await mongoose.connect('mongodb://localhost:27017/test_challenge', { useNewUrlParser: true, useUnifiedTopology: true });
    await Challenge.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.connection.db.dropDatabase();
    await mongoose.disconnect();
  });

  it('should create a new challenge', async () => {
    const res = await request(app)
      .post('/api/challenges')
      .send({
        title: "Addition",
        description: "Add two numbers",
        input_format: "int a, int b",
        output_format: "int",
        example_input: "1 2",
        example_output: "3",
        points: 1
      });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('_id');
    challengeId = res.body._id;
  });

  it('should get challenges with pagination', async () => {
    const res = await request(app)
      .get('/api/challenges?limit=2&skip=0');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.challenges)).toBe(true);
    expect(res.body).toHaveProperty('total');
    expect(res.body).toHaveProperty('limit');
    expect(res.body).toHaveProperty('skip');
  });

  it('should get a challenge by id', async () => {
    const res = await request(app)
      .get(`/api/challenges/${challengeId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('_id', challengeId);
  });

  it('should update a challenge', async () => {
    const res = await request(app)
      .put(`/api/challenges/${challengeId}`)
      .send({ title: "Addition Updated" });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('title', 'Addition Updated');
  });

  it('should return 404 for non-existent challenge update', async () => {
    const res = await request(app)
      .put(`/api/challenges/000000000000000000000000`)
      .send({ title: "Nope" });
    expect(res.statusCode).toBe(404);
  });

  it('should delete a challenge', async () => {
    const res = await request(app)
      .delete(`/api/challenges/${challengeId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('message');
  });

  it('should return 404 for non-existent challenge delete', async () => {
    const res = await request(app)
      .delete(`/api/challenges/000000000000000000000000`);
    expect(res.statusCode).toBe(404);
  });
});