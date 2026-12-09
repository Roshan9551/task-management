export class SubtaskService{

      constructor(subtaskRepository,taskRepository){
            this.subtaskRepository = subtaskRepository;
            this.taskRepository = taskRepository;
      };

      async createSubtask({title,completed,task,project,assignee,priority,dueDate}){
            const parentTask = await this.taskRepository.getTaskById(task);

            if(!parentTask){
                  throw new Error("Parent task not found");
            }

            const subtaskPayload = {
              title,
              completed,
              task,
              project,
              assignee,
              priority,
              dueDate,
            };

            return await this.subtaskRepository.createSubtask(subtaskPayload);
      }

}