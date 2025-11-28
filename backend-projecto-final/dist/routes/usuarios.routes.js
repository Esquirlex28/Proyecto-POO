import { Router } from "express";
import { registrarUsuario, loginUsuario, obtenerUsuarioPorId, actualizarUsuario, cambiarPlan, } from "../controllers/usuarios.controllers.js";
const router = Router();
router.post("/registrar", registrarUsuario);
router.post("/login", loginUsuario);
router.get("/:id", obtenerUsuarioPorId);
router.put("/:id", actualizarUsuario);
router.patch("/:id/plan", cambiarPlan);
export default router;
//# sourceMappingURL=usuarios.routes.js.map