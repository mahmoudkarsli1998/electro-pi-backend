const { db, uuidv4 } = require('../db');

function getTasksByProject(req, res) {
  const { projectId } = req.params;

  const projectExists = db.projects.find((p) => p.id === projectId);
  if (!projectExists) {
    return res.status(404).json({ message: 'Project not found.' });
  }

  const tasks = db.tasks.filter((t) => t.projectId === projectId);
  return res.status(200).json(tasks);
}

function createTask(req, res) {
  const { projectId } = req.params;
  const { title, priority, dueDate } = req.body;

  const projectExists = db.projects.find((p) => p.id === projectId);
  if (!projectExists) {
    return res.status(404).json({ message: 'Project not found.' });
  }

  if (!title || title.trim() === '') {
    return res.status(400).json({ message: 'Task title is required.' });
  }

  const validPriorities = ['Low', 'Medium', 'High'];
  const resolvedPriority = validPriorities.includes(priority) ? priority : 'Medium';

  const newTask = {
    id: `task_${uuidv4()}`,
    projectId,
    title: title.trim(),
    status: 'Pending',
    priority: resolvedPriority,
    dueDate: dueDate || new Date().toISOString(),
  };

  db.tasks.push(newTask);
  return res.status(201).json(newTask);
}

function updateTaskStatus(req, res) {
  const { taskId } = req.params;
  const { status, priority, dueDate } = req.body;

  if (!status && !priority && !dueDate) {
    return res.status(400).json({ message: 'At least one field (status, priority, dueDate) is required to update a task.' });
  }

  const taskIndex = db.tasks.findIndex((t) => t.id === taskId);
  if (taskIndex === -1) {
    return res.status(404).json({ message: 'Task not found.' });
  }

  if (status) {
    db.tasks[taskIndex].status = status;
  }
  if (priority) {
    const validPriorities = ['Low', 'Medium', 'High'];
    if (validPriorities.includes(priority)) {
      db.tasks[taskIndex].priority = priority;
    }
  }
  if (dueDate) {
    db.tasks[taskIndex].dueDate = dueDate;
  }

  return res.status(200).json(db.tasks[taskIndex]);
}

function deleteTask(req, res) {
  const { taskId } = req.params;

  const taskIndex = db.tasks.findIndex((t) => t.id === taskId);
  if (taskIndex === -1) {
    return res.status(404).json({ message: 'Task not found.' });
  }

  const deleted = db.tasks.splice(taskIndex, 1)[0];
  return res.status(200).json(deleted);
}

function getAllTasks(req, res) {
  return res.status(200).json(db.tasks);
}

module.exports = { getTasksByProject, createTask, updateTaskStatus, deleteTask, getAllTasks };
