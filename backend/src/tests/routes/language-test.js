const request = require('supertest');
const app = require('../../app'); // adapte le chemin si besoin

jest.mock('../utils/judge0Api', () => ({
  get: jest.fn((url) => {
    if (url === '/languages') {
      return Promise.resolve({ data: [{ id: 1, name: 'Python' }] });
    }
    if (url === '/languages/42') {
      return Promise.resolve({ data: { id: 42, name: 'C++' } });
    }
    if (url === '/languages/all') {
      return Promise.resolve({ data: [{ id: 1, name: 'Python' }, { id: 2, name: 'Java', archived: true }] });
    }
    return Promise.reject({ message: 'Not found', response: { data: 'Not found' } });
  }),
}));

describe('Language routes', () => {
  it('should list active languages', async () => {
    const res = await request(app).get('/api/languages');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).toHaveProperty('name');
  });

  it('should get language by id', async () => {
    const res = await request(app).get('/api/languages/42');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('id', 42);
    expect(res.body).toHaveProperty('name', 'C++');
  });

  it('should list all languages (active and archived)', async () => {
    const res = await request(app).get('/api/languages/all');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.some(l => l.archived)).toBe(true);
  });

  it('should handle errors gracefully', async () => {
    const res = await request(app).get('/api/languages/9999');
    expect(res.statusCode).toBe(500);
    expect(res.body).toHaveProperty('error');
  });
});