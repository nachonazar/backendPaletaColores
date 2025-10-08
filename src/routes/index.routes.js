import { colorRoutes } from "./colores.routes.js"
import { Router } from "express";

const router = Router();
//get. post, put, delete
router.route("/paletas").get(test);
router.route("/").get(leerPaletas).post(crearPaleta);

export default router;
