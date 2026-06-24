const { Router } = require('express');
const { getProjects, createProject, deleteProject } = require('../controllers/projectController');

const router = Router();

router.get('/', getProjects);
router.post('/', createProject);
router.delete('/:projectId', deleteProject);

module.exports = router;
