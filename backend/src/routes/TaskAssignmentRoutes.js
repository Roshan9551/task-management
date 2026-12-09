import express from 'express';

const router = express.Router();
const taskController = new TaskController();

router.post("/:taskId/assignUser", taskController.assignUser.bind(taskController));
router.post("/:taskId/unassignUser", taskController.unassignUser.bind(taskController));
router.post(
  "/:taskId/reassignUser",
  taskController.reassignUser.bind(taskController),
);