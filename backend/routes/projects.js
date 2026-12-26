import express from 'express';
import Project from '../models/Project.js';

const router = express.Router();

// GET /api/projects - Fetch all projects (featured first, then newest)
router.get('/', async (req, res) => {
    try {
        const projects = await Project.find().sort({featured: -1, createdAt: -1});
        res.json(projects);
    } catch (err) {
        res.status(500).json({error: 'Failed to fetch projects', details: err.message});
    }
});

// POST /api/projects - Add a new project
router.post('/', async (req, res) => {
    try {
        const newPoject = new Project(req.body);
        const saved = await newPoject.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({error: 'Failed to create project', details: err.message});
    }
});

export default router;