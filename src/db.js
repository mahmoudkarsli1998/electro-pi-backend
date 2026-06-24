// In-memory data store (acts as a simple database without needing SQLite/MongoDB)
// Seeded with default data matching the Flutter mock interceptor exactly.
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

const defaultPasswordHash = bcrypt.hashSync('password123', 10);

const db = {
  users: [
    {
      id: 'user_1',
      name: 'John Doe',
      email: 'user@example.com',
      password: defaultPasswordHash,
    },
  ],
  projects: [
    {
      id: 'project_1',
      title: 'Electro Pi Assessment',
      description: 'Implement Flutter Task Manager app with Riverpod and Hive caching.',
      status: 'Active',
    },
    {
      id: 'project_2',
      title: 'Modelli Mobile App',
      description: 'A beauty salon and client loyalty application development.',
      status: 'Active',
    },
    {
      id: 'project_3',
      title: 'Personal Workouts',
      description: 'Weekly gym planning and nutrition monitoring tracker.',
      status: 'Completed',
    },
  ],
  tasks: [
    { id: 'task_1_1', projectId: 'project_1', title: 'Setup folder structure and Clean Architecture', status: 'Done', priority: 'High', dueDate: '2026-06-23T00:00:00.000Z' },
    { id: 'task_1_2', projectId: 'project_1', title: 'Implement Riverpod State Providers', status: 'In Progress', priority: 'High', dueDate: '2026-06-24T00:00:00.000Z' },
    { id: 'task_1_3', projectId: 'project_1', title: 'Build stunning user interface with dark mode', status: 'Pending', priority: 'Medium', dueDate: '2026-06-25T00:00:00.000Z' },
    { id: 'task_1_4', projectId: 'project_1', title: 'Write unit and widget tests for coverage', status: 'Pending', priority: 'Low', dueDate: '2026-06-26T00:00:00.000Z' },
    { id: 'task_2_1', projectId: 'project_2', title: 'Design Maker Profiles page layout', status: 'Done', priority: 'Medium', dueDate: '2026-06-23T00:00:00.000Z' },
    { id: 'task_2_2', projectId: 'project_2', title: 'Integrate loyalty points and transactions API', status: 'In Progress', priority: 'High', dueDate: '2026-06-26T00:00:00.000Z' },
    { id: 'task_3_1', projectId: 'project_3', title: 'Design weekly cardio schedule', status: 'Done', priority: 'Low', dueDate: '2026-06-21T00:00:00.000Z' },
  ],
};

module.exports = { db, uuidv4 };
