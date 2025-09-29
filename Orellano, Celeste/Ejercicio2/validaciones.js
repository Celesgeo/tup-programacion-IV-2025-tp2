import { param, body, query, validationResult } from "express-validator";

// Valida que el ID sea un número entero mayor o igual a 1
export const validarId = [param("id").isInt({ min: 1 })];

// Valida los filtros opcionales de consulta para GET /tareas
export const validarFiltros = [query("completada").optional().isIn(["0", "1"])];

// Valida los datos al crear o modificar una tarea
export const validarTarea = [
    body("titulo").isString().isLength({ min: 1, max: 100 }),
    body("descripcion").optional().isString().isLength({ max: 255 }),
    body("completada").optional().isIn([0, 1])
];

// Verifica las validaciones y devuelve error si hay alguno
export const verificarValidaciones = (req, res) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: "Falla de validacion",
            errores: errores.array(),
        });
    }
};
