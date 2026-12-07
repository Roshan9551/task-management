import express from "express";
import AuthController from "../controllers/AuthController.js";

const router = express.Router();

const authRoutes = new AuthController();

router.post("/register",authRoutes.registerUsers)
router.post("/login",authRoutes.loginUser);
router.post("/logout",authRoutes.logoutUser);


export default router;

