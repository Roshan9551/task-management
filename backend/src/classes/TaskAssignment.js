export class TaskAssignment {
      constructor ( assignees = [],history = []) {
            this.assignees = assignees.map((id) => String(id));
            this.history = history;
      }

      assignUser(userId,createdBy) {

            if (!userId || !createdBy) {
              return false;
            }

            const targetId = String(userId);
            const actorId = String(createdBy);


            if(this.assignees.includes(targetId))
                  return false;

            this.assignees.push(targetId);
            this.history.push({
                  action : "ASSIGNED",
                  userId : targetId,
                  createdBy : actorId,
                  changedAt : new Date()
            });
return true;
      }

      unassignUser(userId,createdBy){

             if (!userId || !createdBy) {
               return false;
             }

            const targetId = String(userId);
            const actorId = String(createdBy);

            

            if(!this.assignees.includes(targetId))
                  return false;

           this.assignees =  this.assignees.filter((id) => id !==targetId);
            this.history.push({
                  action : 'UNASSIGNED',
                  userId : targetId,
                  createdBy : actorId,
                  changedAt : new Date()
            });

            return true;
      }

      reassignUser(fromUserId,toUserId,createdBy) {

            if(!fromUserId || !toUserId || !createdBy)
                  return false;

            const oldId = String(fromUserId);
            const newId = String(toUserId);
            const actorId = String(createdBy);

            if(oldId == newId)
                  return false;

            if(!this.assignees.includes(oldId) || this.assignees.includes(newId))
                  return false;

            this.assignees = this.assignees.filter((id) => id !==oldId).concat(newId);
            this.history.push({
                  action : "REASSIGN",
                  userId : newId,
                  createdBy : actorId,
                  changedAt : new Date()
            })
            return true;

      }

}