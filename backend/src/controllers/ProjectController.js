import ProjectServices from "../services/ProjectServices.js";

class ProjectController{
    constructor(){
        this.projectServices = new ProjectServices();
    }

    async createProject(req, res){
        try{
            const { name, description, members = [], status } = req.body;

            // validate required fields
            if (!name || !description) {
                return res.status(400).json({
                    message: "Project name and description are required"
                });
            }

            // Validate members
            if (!Array.isArray(members)) {
                return res.status(400).json({
                    message: "Members must be an array"
                });
            }

            const userId = req.body.userId;

            if (!userId) {
                return res.status(400).json({
                    message: "User ID is required"
                });
            }


            const project = await this.projectServices.createProject(
                { name, description, members, status }, userId
            );

            return res.status(200).json({
                message: "Project created successfully",
                data: project
            });
        }catch(error){
            return res.status(400).json({
                message: error.message
            });
        }
    }

    async getAllProjects(req, res){
        try{
            const userId = req.query.userId;

            const projects = await this.projectServices.getAllProjects(userId);

            return res.status(200).json({
                message: "Projects fetched successfully",
                data: projects
            });
        }catch(error){
            return res.status(400).json({
                message: error.message
            });
        }
    }

    async getProjectById(req, res){
        try{
            const { projectId } = req.params;
            const userId = req.query.userId;

            if (!projectId) {
                return res.status(400).json({
                    message: "Project ID is required"
                });
            }

            const project = await this.projectServices.getProjectById(projectId, userId);

            return res.status(200).json({
                message: "Project fetched successfully",
                data: project
            });
        }catch(error){
            return res.status(400).json({
                message: error.message
            });
        }
    }

    async updateProject(req, res){
        try{
            const { projectId } = req.params;
            const userId = req.query.userId;

            const { name, description, status } = req.body;

            if (name === undefined && description === undefined && status === undefined) {
                return res.status(400).json({
                    message: "Please provide at least one field to update"
                });
            }

            const updateData = {};

            if(name !== undefined){
                updateData.name = name;
            }

            if(description !== undefined){
                updateData.description = description;
            }

            if(status !== undefined){
                updateData.status = status;
            }

            const project = await this.projectServices.updateProject(projectId, updateData, userId);

            return res.status(200).json({
                message: "Project updated successfully",
                data: project
            });
        }catch(error){
            return res.status(400).json({
                message: error.message
            });
        }
    }

    async deleteProject(req, res){
        try{
            const { projectId } = req.params;
            const userId = req.query.userId;

            if (!projectId) {
                return res.status(400).json({
                    message: "Project ID is required"
                });
            }

            await this.projectServices.deleteProject(projectId, userId);

            return res.status(200).json({
                message: "Project deleted successfully"
            });
        }catch(error){
            return res.status(400).json({
                message: error.message
            });
        }
    }
}

export default ProjectController;