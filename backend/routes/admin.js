import express from 'express';
import jwt from 'jsonwebtoken';
import requireAdmin from '../middleware/auth.js';
import Message from '../models/Message.js';
import Project from '../models/Project.js';

const router = express.Router();

// POST /api/admin/login
router.post('/login', (req, res) => {
  const { password } = req.body;
  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Invalid admin password' });
  }

  const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });

  res.json({ token });
});

// GET /api/admin/messages - List all contact messages (newest first)
router.get('/messages', requireAdmin, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch {
    res.status(500).json({ error: 'Failed to load messages' });
  }
});

// DELETE /api/admin/messages/:id
router.delete('/messages/:id', requireAdmin, async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to delete message' });
  }
});

// POST /api/admin/projects - Add a new project
router.post('/projects', requireAdmin, async (req, res) => {
  try {
    const { title, description, techStack, githubUrl, liveUrl } = req.body;
    const project = await Project.create({
      title,
      description,
      techStack: Array.isArray(techStack)
        ? techStack
        : techStack.split(',').map((t) => t.trim()).filter(Boolean),
      githubUrl,
      liveUrl,
    });
    res.status(201).json(project);
  } catch {
    res.status(400).json({ error: 'Failed to create project' });
  }
});

// DELETE /api/admin/projects/:id
router.delete('/projects/:id', requireAdmin, async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

export default router;