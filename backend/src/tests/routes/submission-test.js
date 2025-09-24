const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../app'); // adapte le chemin si besoin
const Challenge = require('../../database/models/Challenge');
const TestCase = require('../../database/models/TestCase');
const Submission = require('../../database/models/Submissions');
const User = require('../../database/models/User');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret";

describe('Submission routes', () => {
  let user, token, challenge, testCase;

  beforeAll(async () => {
    await mongoose.connect('mongodb://localhost:27017/test_submission', { useNewUrlParser: true, useUnifiedTopology: true });
    await User.deleteMany({});
    await Challenge.deleteMany({});
    await TestCase.deleteMany({});
    await Submission.deleteMany({});

    user = await User.create({ email: 'sub@test.com', password: 'hashed', displayName: 'SubUser' });
    token = jwt.sign({ userId: user._id, roles: user.roles }, JWT_SECRET);

    challenge = await Challenge.create({
      title: "Addition",
      description: "Add two numbers",
      input_format: "int a, int b",
      output_format: "int",
      example_input: "1 2",
      example_output: "3",
      points: 1
    });

    await TestCase.insertMany([
      { challenge_id: challenge._id, input_data: "1 2", expected_output_data: "3" },
      { challenge_id: challenge._id, input_data: "2 2", expected_output_data: "4", hidden: true }
    ]);
  });

  afterAll(async () => {
    await mongoose.connection.db.dropDatabase();
    await mongoose.disconnect();
  });

  it('should reject submission if not authenticated', async () => {
    const res = await request(app)
      .post('/api/submissions')
      .send({ source_code: 'print(1)', language_id: 71, challenge_id: challenge._id });
    expect(res.statusCode).toBe(401);
  });

  it('should submit code and create a submission (mocked judge0)', async () => {
    // Mock judge0Api
    jest.mock('../../utils/judge0Api', () => ({
      post: jest.fn(() => Promise.resolve({
        data: { time: 0.1, memory: 1000, stdout: Buffer.from('3').toString('base64') }
      }))
    }));
    const judge0Api = require('../../utils/judge0Api');

    const res = await request(app)
      .post('/api/submissions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        source_code: 'print(1+2)',
        language_id: 71,
        challenge_id: challenge._id
      });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('submissionId');
    expect(Array.isArray(res.body.results)).toBe(true);
    expect(res.body).toHaveProperty('overallStatus');
  });

  it('should return paginated submissions', async () => {
    const res = await request(app)
      .get('/api/submissions?limit=2&skip=0');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.submissions)).toBe(true);
    expect(res.body).toHaveProperty('total');
    expect(res.body).toHaveProperty('limit');
    expect(res.body).toHaveProperty('skip');
  });

  it('should get a submission by id', async () => {
    const sub = await Submission.findOne();
    const res = await request(app)
      .get(`/api/submissions/${sub._id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('_id', sub._id.toString());
  });

  it('should return 404 for non-existent submission', async () => {
    const res = await request(app)
      .get('/api/submissions/000000000000000000000000');
    expect(res.statusCode).toBe(404);
  });

  // DELETE test (requires requireSelfOrAdmin to be mocked or user to be admin/self)
  it('should delete a submission (as self)', async () => {
    const sub = await Submission.create({
      user_id: user._id,
      challengeId: challenge._id,
      challengeTitle: challenge.title,
      language: 71,
      status: "Accepted",
      submittedAt: new Date(),
      score: 1,
      executionTime: 0.1,
      memoryUsed: 1000
    });

    // Mock requireSelfOrAdmin to always call next()
    jest.spyOn(require('../../utils/authMiddleware'), 'requireSelfOrAdmin').mockImplementation((req, res, next) => next());

    const res = await request(app)
      .delete(`/api/submissions/${sub._id}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('message');
  });
});