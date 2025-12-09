import { colorRoutes } from "./colores.routes.js"
import { Router } from "express";

const router = Router();

router.use("/paletas", colorRoutes);


export default router;