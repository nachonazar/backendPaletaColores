import { crearPaleta, leerPaletas, test } from "../controllers/colores.controllers.js";
import { Router } from "express";

const router = Router();
//get, post, put, delete
router.route("/test").get(test);
router.route("/").get(leerPaletas).post(crearPaleta);

export default router;