const { Router } = require('express');
const { getTasksByProject, createTask, updateTaskStatus, deleteTask, getAllTasks } = require('../controllers/taskController');

const router = Router({ mergeParams: true });

// Routes mounted at /api/projects/:projectId/tasks
router.get('/', getTasksByProject);
router.post('/', createTask);

// Route mounted at /api/tasks
const taskRouter = Router();
taskRouter.get('/', getAllTasks);
taskRouter.put('/:taskId', updateTaskStatus);
taskRouter.delete('/:taskId', deleteTask);

module.exports = { projectTaskRouter: router, taskRouter };
