import { Router } from "express";
import { obtenerProveedor, obtenerProveedores,  crearProveedor, modificarProveedor, eliminarProveedor, obtenerProveedorPorNombre } from "../controllers/proveedores.controller.js";
const router = Router();
router.get("/proveedores", obtenerProveedores);
router.get("/proveedores/:id", obtenerProveedor);
router.get("/proveedor/:nombre", obtenerProveedorPorNombre);
router.post("/proveedores", crearProveedor);
router.patch("/proveedor/:id", modificarProveedor);
router.delete("/proveedores/:id", eliminarProveedor);




export default router;
