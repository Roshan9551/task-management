import Subtask from "../models/Subtasks.js";

export class SubtaskRepository {
  async createSubtask(subtaskData) {
    return await Subtask.create(subtaskData);
  }

  async getAllSubtasks() {
    return await Subtask.find()
      .populate("task", "title description")
      .populate("project", "name description")
      .populate("assignee", "name email");
  }

  async getSubtaskById(subtaskId) {
    return await Subtask.findById(subtaskId)
      .populate("task", "title description")
      .populate("project", "name description")
      .populate("assignee", "name email");
  }

  async updateSubtask(subtaskId, subtaskData) {
    return await Subtask.findByIdAndUpdate(
      subtaskId,
      { $set: subtaskData },
      { new: true, runValidators: true },
    );
  }

  async deleteSubtask(subtaskId) {
    return await Subtask.findByIdAndDelete(subtaskId);
  }

  escapeRegex(text = "") {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  async searchSubtasks(keyword, filters = {}) {
    const trimmedKeyword = typeof keyword === "string" ? keyword.trim() : "";
    const query = {};

    if (trimmedKeyword) {
      const safePattern = new RegExp(this.escapeRegex(trimmedKeyword), "i");
      query.$or = [{ title: safePattern }];
    }

    if (filters.taskId) {
      query.task = filters.taskId;
    }

    if (filters.projectId) {
      query.project = filters.projectId;
    }

    if (typeof filters.completed === "boolean") {
      query.completed = filters.completed;
    }

    return await Subtask.find(query)
      .populate("task", "title description")
      .populate("project", "name description")
      .populate("assignee", "name email")
      .sort({ createdAt: -1 });
  }
}