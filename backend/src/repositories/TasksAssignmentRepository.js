import Task from "../models/Tasks.js";
import { TaskAssignment } from "../classes/TaskAssignment.js";

export class TaskAssignmentRepository {

      async findByTaskId(taskId)
      
      
      {

            const taskData = await Task.findById(taskId);

            if(!taskData) 
                  return null;

            return new TaskAssignment(
                  taskData.assignees || [],
                  taskData.history || []
            );
      }

      async save(taskId,taskAssignment){
            return await Task.findyByIdAndUpdate(
                  taskId,
                  {
                        $set : {
                              assignees : taskAssignment.assignees,
                              history : taskAssignment.history
                        }
                  },
                  { new : true,runValidators: true}
            )
      }
}export default TaskAssignmentRepository;
