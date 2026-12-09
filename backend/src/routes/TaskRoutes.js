import express from "express";
import TaskController from "../controllers/TaskController.js";

const router = express.Router();
const taskController = new TaskController();

// tasks inside a project
router.post("/projects/:projectId/tasks", taskController.createTask.bind(taskController));
router.get("/projects/:projectId/tasks", taskController.getTasksByProject.bind(taskController));

// single task
router.get("/tasks/:taskId", taskController.getTaskById.bind(taskController));
router.put("/tasks/:taskId", taskController.updateTask.bind(taskController));
router.patch("/tasks/:taskId/status", taskController.updateTaskStatus.bind(taskController));
router.delete("/tasks/:taskId", taskController.deleteTask.bind(taskController));

export default router;