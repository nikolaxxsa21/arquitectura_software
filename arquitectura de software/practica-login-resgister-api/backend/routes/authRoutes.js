import express from "express";
import {login, register} from "../controllers/authController.js";
const router = express.Router();

//ruta post/api/register -> regitrar usuario
router.post("/register", register);

//ruta post/api/login -> Iniciar sesion
router.post("/login", login);

export default router;

