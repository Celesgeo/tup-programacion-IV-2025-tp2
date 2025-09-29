import express from "express"
import { db } from "../db.js"
import { validarId, validarRectangulo, verificarValidaciones } from "../validaciones.js";

const router = express.Router()

// GET todos
router.get("/", async (req, res) => {
  const [rows] = await db.execute("SELECT * FROM rectangulos")
res.json({ success: true, data: rows })
})

// GET uno
router.get("/:id", validarId, verificarValidaciones, async (req, res) => {
const id = Number(req.params.id)
  const [result] = await db.execute("SELECT * FROM rectangulos WHERE id = ?", [id])

if (result.length === 0) {
    return res.status(404).json({ success: false, message: "Rectángulo no encontrado" })
}

res.json({ success: true, data: result[0] })
})

// POST
router.post("/", validarRectangulo, verificarValidaciones, async (req, res) => {
const { lado1, lado2 } = req.body
  const perimetro = (lado1 + lado2) * 2
  const superficie = lado1 * lado2

const sql = "INSERT INTO rectangulos (lado_1, lado_2, perimetro, superficie) VALUES (?, ?, ?, ?)"
const [result] = await db.execute(sql, [lado1, lado2, perimetro, superficie])

res.status(201).json({
    success: true,
    data: { id: result.insertId, lado1, lado2, perimetro, superficie }
})
})

// PUT
router.put("/:id", validarId, validarRectangulo, verificarValidaciones, async (req, res) => {
const id = Number(req.params.id)
const { lado1, lado2 } = req.body
const perimetro = (lado1 + lado2) * 2
const superficie = lado1 * lado2

const sql = "UPDATE rectangulos SET lado_1 = ?, lado_2 = ?, perimetro = ?, superficie = ? WHERE id = ?"
const [result] = await db.execute(sql, [lado1, lado2, perimetro, superficie, id])

if (result.affectedRows === 0) {
    return res.status(404).json({ success: false, message: "Rectángulo no encontrado" })
}

res.json({ success: true, data: { id, lado1, lado2, perimetro, superficie } })
})

// DELETE
router.delete("/:id", validarId, verificarValidaciones, async (req, res) => {
const id = Number(req.params.id)

const sql = "DELETE FROM rectangulos WHERE id = ?"
const [result] = await db.execute(sql, [id])

if (result.affectedRows === 0) {
    return res.status(404).json({ success: false, message: "Rectángulo no encontrado" })
}

res.json({ success: true, message: "Rectángulo eliminado" })
})

export default router
