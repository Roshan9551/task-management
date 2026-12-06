import express from "express";
import UserController from "../controllers/UserController.js";
import verifyToken from "../middlewares/authMiddleware.js";

const UserRoutes = express.Router();
const userController = new UserController();

// Public: create a user
UserRoutes.post("/", userController.createUser.bind(userController));

// Protected: require a valid login token
UserRoutes.get("/", verifyToken, userController.getAllUsers.bind(userController));
UserRoutes.get("/:id", verifyToken, userController.getUserById.bind(userController));
UserRoutes.put("/:id/profile", verifyToken, userController.updateUserProfile.bind(userController));
UserRoutes.patch("/:id/role", verifyToken, userController.updateUserRole.bind(userController));
UserRoutes.patch("/:id/status", verifyToken, userController.updateUserStatus.bind(userController));
UserRoutes.delete("/:id", verifyToken, userController.deleteUser.bind(userController));

export default UserRoutes;
