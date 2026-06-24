const request = require('supertest');
const app = require('../src/app');

let token = '';

beforeAll(async () => {
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'user@example.com', password: 'password123' });
  token = res.body.token;
});

describe('GET /api/projects', () => {
  test('should return seeded projects list', async () => {
    const res = await request(app)
      .get('/api/projects')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(3);
  });

  test('should reject request without token', async () => {
    const res = await request(app).get('/api/projects');
    expect(res.statusCode).toBe(401);
  });
});

describe('POST /api/projects', () => {
  test('should create a new project', async () => {
    const res = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'New Test Project', description: 'Test description' });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('New Test Project');
    expect(res.body.status).toBe('Active');
    expect(res.body).toHaveProperty('id');
  });

  test('should reject creation without a title', async () => {
    const res = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${token}`)
      .send({ description: 'No title' });

    expect(res.statusCode).toBe(400);
  });
});
