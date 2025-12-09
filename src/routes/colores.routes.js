import {
  crearPaleta,
  leerPaletas,
  leerPaletasPorId,
  test,
} from "../controllers/colores.controllers.js";
import { Router } from "express";

const router = Router();
//get, post, put, delete
router.route("/test").get(test);
router.route("/").get(leerPaletas).post(crearPaleta);
router.route("/:id").get(leerPaletasPorId);
export default router;
