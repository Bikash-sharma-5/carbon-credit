const Project = require('../models/Project');

exports.createProject = async (req, res) => {
  try {
    console .log(req.body);
    const project = await Project.create(req.body);
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
