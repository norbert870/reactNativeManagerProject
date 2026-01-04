const express = require('express');
const pool = require('../db');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
  const { title, description, imageUrl } = req.body;
  const userId = req.user.userId;

  if (!title) return res.status(400).json({ message: 'Tytuł jest wymagany' });

  try {
    const result = await pool.query(
      'INSERT INTO recipes (user_id, title, description, image_url) VALUES ($1, $2, $3, $4) RETURNING *',
      [userId, title, description, imageUrl]
    );

    res.status(201).json({ message: 'Przepis dodany', recipe: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Błąd serwera' });
  }
});

router.get('/', authMiddleware, async (req, res) => {
  const userId = req.user.userId;

  try {
    const result = await pool.query(
      'SELECT * FROM recipes WHERE user_id = $1 ORDER BY id DESC',
      [userId]
    );

    res.json({ recipes: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Błąd serwera' });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  const recipeId = req.params.id;
  const { title, description, imageUrl } = req.body;
  const userId = req.user.userId;

  if (!title) return res.status(400).json({ message: 'Tytuł jest wymagany' });

  try {
    const existing = await pool.query(
      'SELECT * FROM recipes WHERE id = $1 AND user_id = $2',
      [recipeId, userId]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({ message: 'Przepis nie istnieje lub nie masz do niego dostępu' });
    }

    const updated = await pool.query(
      'UPDATE recipes SET title = $1, description = $2, image_url = $3 WHERE id = $4 RETURNING *',
      [title, description, imageUrl, recipeId]
    );

    res.json({ message: 'Przepis zaktualizowany', recipe: updated.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Błąd serwera' });
  }
});

module.exports = router;
