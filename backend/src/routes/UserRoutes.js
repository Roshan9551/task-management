import express from "express";

import {
  createUser,
  getAllUsers,
  getUserById,
  updateUserProfile,
  updateUserRole,
  updateUserStatus,
  deleteUser,
} from "../controllers/User.controller.js";

const UserRoutes = express.Router();

UserRoutes.post("/", createUser);
UserRoutes.get("/", getAllUsers);
UserRoutes.get("/:id", getUserById);
UserRoutes.put("/:id/profile", updateUserProfile);
UserRoutes.patch("/:id/role", updateUserRole);
UserRoutes.patch("/:id/status", updateUserStatus);
UserRoutes.delete("/:id", deleteUser);
export default UserRoutes;
