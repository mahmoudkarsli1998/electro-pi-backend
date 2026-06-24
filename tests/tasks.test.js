const request = require('supertest');
const app = require('../src/app');

let token = '';

beforeAll(async () => {
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'user@example.com', password: 'password123' });
  token = res.body.token;
});

describe('GET /api/projects/:projectId/tasks', () => {
  test('should return tasks for project_1', async () => {
    const res = await request(app)
      .get('/api/projects/project_1/tasks')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(4);
  });

  test('should return 404 for non-existent project', async () => {
    const res = await request(app)
      .get('/api/projects/nonexistent/tasks')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(404);
  });
});

describe('POST /api/projects/:projectId/tasks', () => {
  let createdTaskId = '';

  test('should create a new task with High priority', async () => {
    const res = await request(app)
      .post('/api/projects/project_1/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Integration test task', priority: 'High' });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Integration test task');
    expect(res.body.priority).toBe('High');
    expect(res.body.status).toBe('Pending');
    createdTaskId = res.body.id;
  });

  test('should update task status to Done', async () => {
    const res = await request(app)
      .put(`/api/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'Done' });

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('Done');
  });

  test('should reject task creation without title', async () => {
    const res = await request(app)
      .post('/api/projects/project_1/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ priority: 'Low' });

    expect(res.statusCode).toBe(400);
  });
});

describe('PUT /api/tasks/:taskId', () => {
  test('should return 404 for non-existent task', async () => {
    const res = await request(app)
      .put('/api/tasks/nonexistent_task')
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'Done' });

    expect(res.statusCode).toBe(404);
  });
});
