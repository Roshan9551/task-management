export class SubtaskController {
  constructor(subtaskService) {
    this.subtaskService = subtaskService;
  }

  createSubtask = async (req, res) => {
    try {
      const { taskId } = req.params;
      const { title, completed, priority, assignee, dueDate } = req.body;

      const subtask = await this.subtaskService.createSubtask({
        title,
        completed,
        priority,
        assignee,
        dueDate,
        task: taskId,
      });

      return res.status(201).json({
        message: "Subtask created successfully",
        data: subtask,
      });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  };

  getAllSubtasks = async (req, res) => {
    try {
      const { taskId } = req.params;
      const { priority } = req.query;

      const subtasks = await this.subtaskService.getAllSubtasks(taskId, {
        priority,
      });

      return res.status(200).json({
        message: "Subtasks fetched successfully",
        data: subtasks,
      });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  };

  getSubtaskById = async (req, res) => {
    try {
      // Fixed: Changed from taskId to subtaskId
      const { subtaskId } = req.params;
      const subtask = await this.subtaskService.getSubtaskById(subtaskId);

      if (!subtask) {
        return res.status(404).json({ message: "Subtask not found" });
      }

      return res.status(200).json({
        message: "Subtask fetched successfully",
        data: subtask,
      });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  };

  updateSubtask = async (req, res) => {
    try {
      const { subtaskId } = req.params;
      const { title, completed, priority, assignee, dueDate } = req.body;

      // Filter out undefined fields so partial updates don't overwrite existing data
      const updates = Object.fromEntries(
        Object.entries({
          title,
          completed,
          priority,
          assignee,
          dueDate,
        }).filter(([_, value]) => value !== undefined),
      );

      const subtask = await this.subtaskService.updateSubtask(
        updates,
        subtaskId,
      );

      return res.status(200).json({
        message: "Subtask updated successfully",
        data: subtask,
      });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  };

  deleteSubtask = async (req, res) => {
    try {
      const { subtaskId } = req.params;
      await this.subtaskService.deleteSubtask(subtaskId);

      return res.status(200).json({
        message: "Subtask deleted successfully",
      });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  };
}
