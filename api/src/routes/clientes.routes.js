import { Router } from "express";
import { obtenerClientes, obtenerCliente, crearCliente, modificarCliente, eliminarCliente } from "../controllers/clientes.controller.js";

const router = Router();
router.get("/clientes", obtenerClientes);
router.get("/clientes/:nombre", obtenerCliente);
router.post("/clientes", crearCliente);
router.patch("/cliente/:id", modificarCliente)
router.delete("/clientes/:id", eliminarCliente)


export default router;