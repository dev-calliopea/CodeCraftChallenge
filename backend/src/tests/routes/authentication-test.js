const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../app'); // adapte si besoin
const User = require('../database/models/User'); // adapte le chemin si besoin
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret";

describe('Authentication routes', () => {
  beforeAll(async () => {
    // Connecte à une base de test
    await mongoose.connect('mongodb://localhost:27017/test_auth', { useNewUrlParser: true, useUnifiedTopology: true });
    await User.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.connection.db.dropDatabase();
    await mongoose.disconnect();
  });

  const userData = { email: 'test@example.com', password: 'Test1234', displayName: 'TestUser' };

  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(userData);
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('userId');
    expect(res.body.message).toMatch(/User created/i);
  });

  it('should not register with existing email', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(userData);
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toMatch(/already in use/i);
  });

  it('should login with correct credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: userData.email, password: userData.password });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body).toHaveProperty('userId');
    expect(res.body).toHaveProperty('displayName', userData.displayName);
  });

  it('should not login with wrong password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: userData.email, password: 'wrongpass' });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toMatch(/invalid credentials/i);
  });

  it('should get current user info with valid token', async () => {
    // Login to get token
    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({ email: userData.email, password: userData.password });
    const token = loginRes.body.token;

    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('email', userData.email);
    expect(res.body).toHaveProperty('displayName', userData.displayName);
    expect(res.body).not.toHaveProperty('password');
  });

  it('should not get user info without token', async () => {
    const res = await request(app)
      .get('/api/auth/me');
    expect(res.statusCode).toBe(401);
    expect(res.body.error).toMatch(/unauthorized/i);
  });
});