import express from "express";
import ProjectController from "../controllers/ProjectController.js";

const router = express.Router();

const projectController = new ProjectController();

router.post("/", projectController.createProject.bind(projectController));

router.get("/", projectController.getAllProjects.bind(projectController));

router.get("/:projectId", projectController.getProjectById.bind(projectController));

router.put("/:projectId", projectController.updateProject.bind(projectController));

router.delete("/:projectId", projectController.deleteProject.bind(projectController));

export default router;