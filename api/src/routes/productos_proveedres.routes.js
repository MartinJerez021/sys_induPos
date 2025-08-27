import { Router } from "express";
import { nuevoProd_Provee } from "../controllers/productos_provee.controller.js";

const router = Router();
router.post("/productosProveedores", nuevoProd_Provee);

export default router;
