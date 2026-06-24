const { db, uuidv4 } = require('../db');

function getProjects(req, res) {
  db.projects.forEach((project) => {
    const projectTasks = db.tasks.filter((t) => t.projectId === project.id);
    if (projectTasks.length > 0) {
      const allDone = projectTasks.every((t) => t.status === 'Done');
      project.status = allDone ? 'Completed' : 'Active';
    }
  });
  return res.status(200).json(db.projects);
}

function createProject(req, res) {
  const { title, description } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ message: 'Project title is required.' });
  }

  const newProject = {
    id: `project_${uuidv4()}`,
    title: title.trim(),
    description: description ? description.trim() : '',
    status: 'Active',
  };

  db.projects.push(newProject);

  return res.status(201).json(newProject);
}

function deleteProject(req, res) {
  const { projectId } = req.params;

  const projectIndex = db.projects.findIndex((p) => p.id === projectId);
  if (projectIndex === -1) {
    return res.status(404).json({ message: 'Project not found.' });
  }

  const deleted = db.projects.splice(projectIndex, 1)[0];
  // Cascade delete all tasks belonging to this project
  db.tasks = db.tasks.filter((t) => t.projectId !== projectId);

  return res.status(200).json(deleted);
}

module.exports = { getProjects, createProject, deleteProject };
