import {
    BorrarColorPorId,
  crearColor,
  editarColorPorId,
  leerColores,
  leerColoresPorId,
  test,
} from "../controllers/colores.controllers.js";
import { Router } from "express";

const router = Router();
//get, post, put, delete solicitud, request
router.route("/test").get(test);
router.route("/").get(leerColores).post(crearColor);
router.route("/:id").get(leerColoresPorId).delete(BorrarColorPorId).put(editarColorPorId);
export default router;
