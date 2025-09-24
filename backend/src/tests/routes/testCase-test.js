const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../app'); // adapte le chemin si besoin
const TestCase = require('../../database/models/TestCase');

describe('TestCase routes', () => {
  let testCaseId;

  beforeAll(async () => {
    await mongoose.connect('mongodb://localhost:27017/test_testcase', { useNewUrlParser: true, useUnifiedTopology: true });
    await TestCase.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.connection.db.dropDatabase();
    await mongoose.disconnect();
  });

  it('should create a new test case', async () => {
    const res = await request(app)
      .post('/api/testcases')
      .send({
        challenge_id: new mongoose.Types.ObjectId(),
        input_data: "1 2",
        expected_output_data: "3",
        hidden: false
      });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('_id');
    testCaseId = res.body._id;
  });

  it('should get test cases with pagination', async () => {
    const res = await request(app)
      .get('/api/testcases?limit=2&skip=0');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.testCases)).toBe(true);
    expect(res.body).toHaveProperty('total');
    expect(res.body).toHaveProperty('limit');
    expect(res.body).toHaveProperty('skip');
  });

  it('should get a test case by id', async () => {
    const res = await request(app)
      .get(`/api/testcases/${testCaseId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('_id', testCaseId);
  });

  it('should update a test case', async () => {
    const res = await request(app)
      .put(`/api/testcases/${testCaseId}`)
      .send({ input_data: "2 3" });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('input_data', '2 3');
  });

  it('should return 404 for non-existent test case update', async () => {
    const res = await request(app)
      .put(`/api/testcases/000000000000000000000000`)
      .send({ input_data: "nope" });
    expect(res.statusCode).toBe(404);
  });

  it('should delete a test case', async () => {
    const res = await request(app)
      .delete(`/api/testcases/${testCaseId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('message');
  });

  it('should return 404 for non-existent test case delete', async () => {
    const res = await request(app)
      .delete(`/api/testcases/000000000000000000000000`);
    expect(res.statusCode).toBe(404);
  });
});