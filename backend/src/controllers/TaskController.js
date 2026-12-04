export class TaskController {
      constructor(taskAssignmentService){
            this.taskAssignmentService = taskAssignmentService
      }

      async assignUser(req,res) {
            
            try {
            const {taskId} = req.params;
            const {userId} = req.body;
            const actorId = req.user?.id || req.user?._id;

            const updatedTask = await this.taskAssignmentService.assignUser({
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

            const updatedTask = await this.taskAssignmentService.unassignUser({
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

                  const updatedTask = await this.taskAssignmentService.reassignUser({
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