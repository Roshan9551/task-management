import mongoose from "mongoose";
import ProjectServices from "./ProjectServices.js";
import ProjectRepository from "../repositories/ProjectRepository.js";
import TasksRepository from "../repositories/TasksRepository.js";
import TaskAssignmentRepository from "../repositories/TasksAssignmentRepository.js";
import Project from "../models/Projects.js";

const VALID_STATUSES = ["pending", "in-progress", "completed"];
const VALID_PRIORITIES = ["low", "medium", "high"];

class TaskServices{
    constructor(){
        this.taskRepo = new TasksRepository();
        this.projectRepo = new ProjectRepository();
        this.projectServ = new ProjectServices();

        this.taskAssignmentRepo = new TaskAssignmentRepository();
        this.projectModel = Project;
    }

    async createTask(taskData, userId){
        const { title, description, project, dueDate, priority } = taskData;

        if (!title || !description || !project || !dueDate) {
            throw new Error("Title, description, project and due date are required");
        }

        if (!mongoose.isValidObjectId(project)) {
            throw new Error("Invalid project ID");
        }

        const isOwner = await this.projectRepo.isProjectOwner(project, userId);

        if (!isOwner) {
            throw new Error("Only the project owner can create tasks");
        }

        return await this.taskRepo.createTask({
            title, 
            description,
            project,
            dueDate,
            priority,
            createdBy: userId
        });
    }

    async getTasksByProject(projectId, userId, filters = {}){
        if(!mongoose.isValidObjectId(projectId)){
            throw new Error("Project Id is required");
        }

        await this.projectRepo.getProjectById(projectId, userId);

        const query = {};

        if(filters.status !== undefined){
            if(!VALID_STATUSES.includes(filters.status)){
                throw new Error("Invalid status filter");
            }

            query.status = filters.status;
        }

        if(filters.priority !== undefined){
            if(!VALID_PRIORITIES.includes(filters.priority)){
                throw new Error("Invalid priority filter");
            }

            query.priority = filters.priority;
        }

        return await this.taskRepo.getTasksByProjectId(projectId, query);
    }

    async getTaskById(taskId, userId){
        if (!mongoose.isValidObjectId(taskId)) {
            throw new Error("Invalid task ID");
        }

        const task = await this.taskRepo.getTaskById(taskId);
        if (!task) {
            throw new Error("Task not found");
        }

        const projectId = task.project._id.toString();

        // checks project exists and user is owner or member
        await this.projectServ.getProjectById(projectId, userId);

        return task;
    }

    async updateTask(taskId, updateData, userId){
        if(!mongoose.isValidObjectId(taskId)){
            throw new Error("Invalid task id");
        }

        const task = await this.taskRepo.getTaskById(taskId);
        if(!task){
            throw new Error("Task not found.");
        }

        const isOwner = await this.projectRepo.isProjectOwner(task.project._id, userId);
        if(!isOwner){
            throw new Error("Only project owner can update the tasks");
        }

        const allowedUpdates = {};
        
        if(updateData.title !== undefined){
            allowedUpdates.title = updateData.title;
        }

        if(updateData.description !== undefined){
            allowedUpdates.description = updateData.description;
        }

        if(updateData.priority !== undefined){
            allowedUpdates.priority = updateData.priority;
        }

        if(updateData.dueDate !== undefined){
            allowedUpdates.dueDate = updateData.dueDate;
        }

        if (Object.keys(allowedUpdates).length === 0) {
            throw new Error('No valid fields provided for update');
        }

        return await this.taskRepo.updateTask(taskId, allowedUpdates);
    }

    async updateTaskStatus(taskId, status, userId){
        if (!mongoose.isValidObjectId(taskId)) {
            throw new Error("Invalid task ID");
        }

        if (!status || !VALID_STATUSES.includes(status)) {
            throw new Error("Status must be one of: pending, in-progress, completed");
        }

        const task = await this.taskRepo.getTaskById(taskId);
        if (!task) {
            throw new Error("Task not found");
        }

        const projectId = task.project._id.toString();

        const isOwner = await this.projectRepo.isProjectOwner(projectId, userId);
        if (!isOwner) {
            throw new Error("Only the project owner can update task status");
        }

        if (task.status === status) {
            return task;
        }

        return await this.taskRepo.updateTaskStatus(taskId, status);
    }

    async deleteTask(taskId, userId){
        if(!mongoose.isValidObjectId(taskId)){
            throw new Error("Invalid task id");
        }

        const task = await this.taskRepo.getTaskById(taskId);
        if(!task){
            throw new Error("Task not found.");
        }

        const isOwner = await this.projectRepo.isProjectOwner(task.project._id, userId);
        if(!isOwner){
            throw new Error("Only project owner can update the tasks");
        }

        return await this.taskRepo.deleteTask(taskId);
    }

    async assignUser({taskId,userId,actorId}) {
            const assignment = await this.taskAssignmentRepo.findByTaskId(taskId);

            if(!assignment)
                  throw new Error("Task not found");

            if(this.projectModel){
                  const taskDoc = await this.projectModel.db.model("Task").findById(taskId);
                  if(taskDoc?.project) {
                        const projectDoc = await this.projectModel.findById(taskDoc.project);
                        const membersId = (projectDoc?.members || []).map((id) => String(id));
                        if(!membersId.includes(String(userId))){
                              throw new Error("User is not a member of this project");
                        }
                  }
            }

 const updated = assignment.assignUser(userId,actorId);

      if(!updated){
            throw new Error("User cannot be assigned (missing ID or already assigned)");
      }

return await this.taskAssignmentRepo.save(taskId,assignment);
      }  

      async unassignUser({taskId,userId,actorId}) {

            const assignment = await this.taskAssignmentRepo.findByTaskId(taskId);

            if(!assignment) 
                  throw new Error("Task not found");

            const updated = assignment.unassignUser(userId,actorId);

            if(!updated){
                  throw new Error("User cannot be unassigned (missing ID or not assigned)");
            }

return await this.taskAssignmentRepo.save(taskId, assignment);
      }

      async reassignUser({taskId,fromUserId,toUserId,actorId}) {

            const assignment = await this.taskAssignmentRepo.findByTaskId(taskId);

            if(!assignment) 
                  throw new Error("Task not found");

            if(this.projectModel){
                  const taskDoc = await this.projectModel.db.model("Task").findById(taskId);

                  if(taskDoc?.project) {
                        const projectDoc = await this.projectModel.findById(taskDoc.project);
                        const membersId  = (projectDoc?.members || []).map((id) => String(id));

                        if(!membersId.includes(String(toUserId))){
                              throw new Error("Target user is not a member of this project.");
                        }
                  }
            }

            const updated = assignment.reassignUser(fromUserId,toUserId,actorId);

            if(!updated){
                  throw new Error("User cannot be reassigned (missing ID or not assigned)");
            }

            return await this.taskAssignmentRepo.save(taskId,assignment);
      }

}

export default TaskServices;
