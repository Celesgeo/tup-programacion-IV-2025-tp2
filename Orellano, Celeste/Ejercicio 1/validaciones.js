import { param, body, validationResult } from "express-validator";

export const validarId = param("id").isInt({ min: 1 }).withMessage("ID inválido");

// Validar creación/modificación de rectángulo
export const validarRectangulo = [
body("lado1")
    .isFloat({ min: 0.01 })
    .withMessage("El lado1 debe ser un número positivo"),
body("lado2")
    .isFloat({ min: 0.01 })
    .withMessage("El lado2 debe ser un número positivo"),
];


export const verificarValidaciones = (req, res, next) => {
const errores = validationResult(req);
if (!errores.isEmpty()) {
    return res.status(400).json({
    success: false,
    message: "Falla de validación",
    errores: errores.array(),
    });
}
};
