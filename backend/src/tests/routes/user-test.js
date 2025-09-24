const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../app'); // adapte le chemin si besoin
const User = require('../../database/models/User');
const jwt = require('jsonwebtoken');

// Mock requireAdmin and requireSelfOrAdmin to always call next()
jest.mock('../../utils/authMiddleware', () => ({
  requireAdmin: (req, res, next) => next(),
  requireSelfOrAdmin: (req, res, next) => next()
}));

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret";

describe('User routes', () => {
  let userId, token;

  beforeAll(async () => {
    await mongoose.connect('mongodb://localhost:27017/test_user', { useNewUrlParser: true, useUnifiedTopology: true });
    await User.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.connection.db.dropDatabase();
    await mongoose.disconnect();
  });

  it('should create a new user', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ email: 'user1@test.com', password: 'Test1234', displayName: 'User1' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('userId');
    userId = res.body.userId;
    token = jwt.sign({ userId, roles: ['user'] }, JWT_SECRET);
  });

  it('should not create a user with existing email', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ email: 'user1@test.com', password: 'Test1234', displayName: 'User1' });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toMatch(/already in use/i);
  });

  it('should get all users with pagination', async () => {
    const res = await request(app)
      .get('/api/users?limit=2&skip=0');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.users)).toBe(true);
    expect(res.body).toHaveProperty('total');
    expect(res.body).toHaveProperty('limit');
    expect(res.body).toHaveProperty('skip');
  });

  it('should get leaderboard', async () => {
    const res = await request(app)
      .get('/api/users/leaderboard?limit=2&skip=0');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.users)).toBe(true);
    expect(res.body).toHaveProperty('total');
  });

  it('should get a user by id', async () => {
    const res = await request(app)
      .get(`/api/users/${userId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('_id', userId);
  });

  it('should update a user', async () => {
    const res = await request(app)
      .put(`/api/users/${userId}`)
      .send({ displayName: 'User1Updated' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('displayName', 'User1Updated');
  });

  it('should return 404 for non-existent user update', async () => {
    const res = await request(app)
      .put(`/api/users/000000000000000000000000`)
      .send({ displayName: 'Nope' });
    expect(res.statusCode).toBe(404);
  });

  it('should find user by displayName', async () => {
    const res = await request(app)
      .get('/api/users/find/by-identity/User1Updated');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('displayName', 'User1Updated');
  });

  it('should find user by email', async () => {
    const res = await request(app)
      .get('/api/users/find/by-identity/user1@test.com');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('email', 'user1@test.com');
  });

  it('should return 404 for unknown identity', async () => {
    const res = await request(app)
      .get('/api/users/find/by-identity/unknownidentity');
    expect(res.statusCode).toBe(404);
  });

  it('should delete a user', async () => {
    const res = await request(app)
      .delete(`/api/users/${userId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('message');
  });

  it('should return 404 for non-existent user delete', async () => {
    const res = await request(app)
      .delete(`/api/users/000000000000000000000000`);
    expect(res.statusCode).toBe(404);
  });
});