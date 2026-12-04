import express from 'express';


const app = express();

const router = app.Router();

router.post("/:taskId/assignUser", taskController.assignUser.bind(taskController));
router.post("/:taskId/unassignUser", taskController.unassignUser.bind(taskController));
router.post(
  "/:taskId/reassignUser",
  taskController.reassignUser.bind(taskController),
);