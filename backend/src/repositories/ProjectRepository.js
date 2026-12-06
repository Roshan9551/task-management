import mongoose from "mongoose";
import Project from "../models/Projects.js";
import Users from "../models/Users.js";

class ProjectRepository{
    async createProject(projectData){
        return await Project.create(projectData);
    }

    async getAllProjects(userId){
        return await Project.find({
            $or: [
                { owner: userId },
                { members: userId }
            ]
        }).populate('owner', 'name email')
        .populate('members', 'name email')
        .sort({ createdAt: -1 });
    }

    async getProjectById(projectId){
        return await Project.findById(projectId)
        .populate('owner', 'name email')
        .populate('members', 'name email');
    }

    async updateProject(projectId, updateData){
        return await Project.findByIdAndUpdate(
            projectId,
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).populate('owner', 'name email')
        .populate('members', 'name email');
    }

    async deleteProject(projectId){
        return await Project.findByIdAndDelete(projectId);
    }

    async isProjectOwner(projectId, userId){
        return await Project.exists({
            _id: projectId,
            owner: userId
        });
    }

    async isProjectMember(projectId, userId){
        return await Project.exists({
            _id: projectId,
            members: userId
        });
    }
}

export default ProjectRepository;