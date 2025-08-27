import { Router } from "express";
import { obtenerVentas, crearVenta} from "../controllers/ventas.controller.js";

const router = Router();
router.post("/venta", crearVenta);
router.post("/obtenerventas", obtenerVentas);


export default router;
