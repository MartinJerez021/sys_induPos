import { Router } from "express";
import {  nuevoProd_Precios} from "../controllers/prod_precios.controller.js";

const router = Router();
router.post("/productosPrecios", nuevoProd_Precios);

export default router;
