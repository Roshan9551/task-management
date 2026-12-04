
export class TaskAssignmentService {
      constructor(taskAssignmentRepo,projectModel = null) {
            this.taskAssignmentRepo = taskAssignmentRepo;
            this.projectModel = projectModel;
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