import TaskServices from "../services/TaskServices.js";
class TaskController{
    constructor(){
        this.taskServ = new TaskServices();
    }

    async createTask(req, res){
        try{
            const { projectId } = req.params;
            const userId = req.query.userId;
            const { title, description, dueDate, priority } = req.body;

            const task = await this.taskServ.createTask(
                { title, description, dueDate, priority, project: projectId },
                userId
            );

            return res.status(200).json({
                message: "Task created successfully",
                data: task
            });
        }catch(error){
            return res.status(400).json({
                message: error.message
            });
        }
    }

    async getTasksByProject(req, res){
        try{
            const { projectId } = req.params;
            const { status, priority } = req.query;
            const userId = req.query.userId;

            const tasks = await this.taskServ.getTasksByProject(projectId, userId, { status, priority });

            return res.status(200).json({
                message: "Tasks fetched successfully",
                data: tasks
            });
        }catch(error){
            return res.status(400).json({
                message: error.message
            });
        }
    }

    async getTaskById(req, res){
        try{
            const { taskId } = req.params;
            const userId = req.query.userId;

            const task = await this.taskServ.getTaskById(taskId, userId);

            return res.status(200).json({
                message: "Task fetched successfully",
                data: task
            });
        }catch(error){
            return res.status(400).json({
                message: error.message
            });
        }
    }

    async updateTask(req, res){
        try{
            const { taskId } = req.params;
            const userId = req.query.userId;
            const { title, description, priority, dueDate } = req.body;

            if([title, description, priority, dueDate].every(v => v === undefined)){
                return res.status(400).json({
                    message: "Please provide atleast one field to update."
                });
            }

            const task = await this.taskServ.updateTask(taskId, { title, description, priority, dueDate }, userId);

            return res.status(200).json({
                message: "Task updated successfully",
                data: task
            });
        }catch(error){
            return res.status(400).json({
                message: error.message
            });
        }
    }

    async updateTaskStatus(req, res){
        try{
            const { taskId } = req.params;
            const userId = req.query.userId;
            const { status } = req.body;

            const task = await this.taskServ.updateTaskStatus(taskId, status, userId);

            return res.status(200).json({
                message: "Task status updated succesfully",
                data: task
            });
        }catch(error){
            return res.status(400).json({
                message: error.message
            });
        }
    }

    async deleteTask(req, res){
        try{
            const { taskId } = req.params;
            const userId = req.query.userId;

            await this.taskServ.deleteTask(taskId, userId);

            return res.status(200).json({
                message: "Task deleted successfully"
            });
        }catch(error){
            return res.status(400).json({
                message: error.message
            });
        }
    }

    async assignUser(req,res) {
            
            try {
            const {taskId} = req.params;
            const {userId} = req.body;
            const actorId = req.user?.id || req.user?._id;

            const updatedTask = await this.taskServ.assignUser({
                  taskId,
                  userId,
                  actorId
            });

            return res.status(200).json({
                  success : true,
                  data : updatedTask
            })
      } catch(error) {
            const statusCode = error.message === "Task not found" ? 404:400;
            return res.status(statusCode).json({
                  success : false,
                  message : error.message
            }) 
      }
      }

      async unassignUser(req,res) {

            try {

            const {taskId} = req.params;
            const {userId} = req.body;
            const actorId = req.user?.id || req.user?._id;

            const updatedTask = await this.taskServ.unassignUser({
                  taskId,
                  userId,
                  actorId
            });

            return res.status(200).json({
                  success : true,
                  data: updatedTask
            });
      } catch (error) {
            const statusCode = error.message === "Task not found" ? 404:400;
            return res.status(statusCode).json({
                  success : false,
                  message : error.message
            })
      }}

      async reassignUser(req,res) {
            try {
                  const {taskId} = req.params;
                  const {fromUserId,toUserId} = req.body;
                  const actorId = req.user?.id || req.user?._id;

                  const updatedTask = await this.taskServ.reassignUser({
                        taskId,
                        fromUserId,
                        toUserId,
                        actorId
                  });

                  return res.status(200).json({
                        success : true,
                        data : updatedTask
                  });
            } catch (error) {
                  const statusCode = error.message === "Task not found" ?404:400;

                  return res.status(statusCode).json({
                        success : false,
                        message : error.message
                  })
            }
      }
}

export default TaskController;