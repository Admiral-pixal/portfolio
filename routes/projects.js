const router = require('express').Router();
const db = require('../db/database');
const auth = require('../middleware/auth');

router.get('/', (req, res) => res.json(db.getProjects()));
router.get('/featured', (req, res) => res.json(db.getFeatured()));

router.post('/', auth, (req, res) => {
  const { title, description, category, tech, image, live_url, github_url, featured, order_index } = req.body;
  const proj = db.addProject({ title, description, category, tech, image, live_url, github_url, featured: featured ? 1 : 0, order_index: order_index || 0 });
  res.json(proj);
});

router.put('/:id', auth, (req, res) => {
  const { title, description, category, tech, image, live_url, github_url, featured, order_index } = req.body;
  db.updateProject(req.params.id, { title, description, category, tech, image, live_url, github_url, featured: featured ? 1 : 0, order_index: order_index || 0 });
  res.json({ success: true });
});

router.delete('/:id', auth, (req, res) => {
  db.deleteProject(req.params.id);
  res.json({ success: true });
});

module.exports = router;
