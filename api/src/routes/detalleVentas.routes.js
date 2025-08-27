import { Router } from "express";
import {cDetalleVenta} from "../controllers/detalleVentas.controller.js";

const router = Router();
router.post("/detalleVenta", cDetalleVenta);

export default router;
