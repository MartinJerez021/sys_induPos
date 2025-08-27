import { Router } from "express";
import { obtenerProductos, obtenerProducto, crearProducto, modificarProducto, eliminarProducto } from "../controllers/productos.controller.js";

const router = Router();
router.get("/productos", obtenerProductos);
router.get("/productos/:detalle", obtenerProducto);
router.post("/productos", crearProducto);
router.post("/producto", eliminarProducto);
router.patch("/producto/:id", modificarProducto)


export default router;
