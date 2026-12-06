import express from "express";
import UserController from "../controllers/UserController.js";

const router = express.Router();

const userController = new UserController();

router.post("/register",userController.registerUsers)
router.post("/login",userController.loginUser);
router.post("/logout",userController.logoutUser);

router.post("/forgot-password", userController.forgetPassword);

router.post("/reset-password", userController.resetPassword);

export default router;

