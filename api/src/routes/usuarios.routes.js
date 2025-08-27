import { Router } from "express";
import { validarUsuario } from "../controllers/usuarios.controller.js";

const router = Router();
router.post("/usuarios", validarUsuario);


export default router;
