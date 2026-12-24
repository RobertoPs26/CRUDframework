const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /devs
router.get('/', async (req, res, next) => {
  try {
    const r = await pool.query('SELECT * FROM usuarios ORDER BY id');
    res.json(r.rows);
  } catch (err) {
    next(err);
  }
});

// POST /devs
router.post('/', async (req, res, next) => {
  try {
    const { nombre, edad, habilidades } = req.body;
    const r = await pool.query(
      'INSERT INTO usuarios (nombre, edad, habilidades) VALUES ($1, $2, $3) RETURNING *',
      [nombre, Number(edad), habilidades]
    );
    res.status(201).json(r.rows[0]);
  } catch (err) {
    next(err);
  }
});

// PUT /devs/:id
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre, edad, habilidades } = req.body;
    const r = await pool.query(
      'UPDATE usuarios SET nombre=$1, edad=$2, habilidades=$3 WHERE id=$4 RETURNING *',
      [nombre, Number(edad), habilidades, id]
    );
    if (!r.rows[0]) {
      return res.status(404).json({ error: 'Registro no encontrado' });
    }
    res.json(r.rows[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE //:id
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM usuarios WHERE id=$1', [id]);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;