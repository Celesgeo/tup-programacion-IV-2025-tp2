import express from 'express';
import { body, validationResult } from 'express-validator';
import { db } from '../db.js';

const router = express.Router();

// GET todas las tareas
router.get('/', (req, res) => {
    db.query('SELECT * FROM tareas', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// POST crear tarea
router.post(
    '/',
    body('titulo').notEmpty().withMessage('El título es obligatorio'),
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

        const { titulo, descripcion } = req.body;
        db.query(
            'INSERT INTO tareas (titulo, descripcion) VALUES (?, ?)',
            [titulo, descripcion],
            (err, results) => {
                if (err) return res.status(500).json({ error: err.message });
                res.status(201).json({ message: 'Tarea creada', id: results.insertId });
            }
        );
    }
);

// DELETE tarea por id
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM tareas WHERE id = ?', [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.affectedRows === 0) return res.status(404).json({ message: 'Tarea no encontrada' });
        res.json({ message: 'Tarea eliminada' });
    });
});

export default router;
