import mongoose from "mongoose";
import Task from "../models/Tasks.js";
import ProjectRepository from "../repositories/ProjectRepository.js";

const VALID_STATUSES = ["planning", "active", "on_hold", "completed"];

class ProjectServices {
    constructor() {
        this.projectRepo = new ProjectRepository();
    }

    async createProject(projectData, userId) {
        const { name, description, members = [], status } = projectData;

        if (!name || !description) {
            throw new Error("Project name and description are required.");
        }

        if (status !== undefined && !VALID_STATUSES.includes(status)) {
            throw new Error("Invalid project status");
        }

        // owner should not be duplicated in members
        const uniqueMembers = [
            ...new Set(members.map(id => id.toString()))
        ].filter(id => id !== userId.toString());

        const project = await this.projectRepo.createProject({
            name,
            description,
            owner: userId,
            members: uniqueMembers,
            ...(status && { status })
        });

        return project;
    }

    async getAllProjects(userId) {
        if (!mongoose.isValidObjectId(userId)) {
            throw new Error("Invalid user id");
        }

        const projects = await this.projectRepo.getAllProjects(userId);

        const stats = await Task.aggregate([
            { $match: { project: { $in: projects.map((p) => p._id) } } },
            {
                $group: {
                    _id: "$project",
                    total: { $sum: 1 },
                    done: { $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] } },
                },
            },
        ]);

        const statsMap = new Map(stats.map((s) => [s._id.toString(), s]));

        return projects.map((project) => {
            const s = statsMap.get(project._id.toString());
            return {
                ...project.toObject(),
                taskCount: s?.total ?? 0,
                progress: s ? Math.round((s.done / s.total) * 100) : 0,
            };
        });
    }

    async getProjectById(projectId, userId) {
        if (!mongoose.isValidObjectId(projectId)) {
            throw new Error("Invalid project ID");
        }

        const project = await this.projectRepo.getProjectById(projectId);

        if (!project) {
            throw new Error("Project not found");
        }

        const ownerId = project.owner._id.toString();

        const isMember = project.members.some(
            member => member._id.toString() === userId.toString()
        );

        if (ownerId !== userId.toString() && !isMember) {
            throw new Error('You are not authorized to access this project');
        }

        return project;
    }

    async updateProject(projectId, updateData, userId) {
        const isOwner = await this.projectRepo.isProjectOwner(projectId, userId);

        if (!isOwner) {
            throw new Error('Only the project owner can update this project');
        }

        const allowedUpdates = {};

        if (updateData.name !== undefined) {
            allowedUpdates.name = updateData.name;
        }

        if (updateData.description !== undefined) {
            allowedUpdates.description = updateData.description;
        }

        if (updateData.status !== undefined) {
            if (!VALID_STATUSES.includes(updateData.status)) {
                throw new Error("Invalid project status");
            }
            allowedUpdates.status = updateData.status;
        }

        if (Object.keys(allowedUpdates).length === 0) {
            throw new Error('No valid fields provided for update');
        }

        return await this.projectRepo.updateProject(projectId, allowedUpdates);
    }

    async deleteProject(projectId, userId) {
        const isOnwer = await this.projectRepo.isProjectOwner(projectId, userId);

        if (!isOnwer) {
            throw new Error("Only project owner can delete this project.");
        }

        return await this.projectRepo.deleteProject(projectId);
    }
}

export default ProjectServices;