import mongoose from "mongoose";

const subtaskSchema = new mongoose.Schema({
      title : {
            type : String,
            required : [true,"Title is required"],
            trim : true,
            minlength : 3,
            maxlength : 100
      },
      completed : {
            type : Boolean,
            default : false
      },
      task : {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'Task',
            required : true,
            index : true
      },
      project : {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'Project',
            required : true,
            index : true
      },
      assignee : {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'User',
      },
      priority : {
            type : String,
            enum : ['low','medium','high'],
            default : 'medium'
      },
      dueDate : {
            type : Date,
      }
},{timestamps : true});

const Subtask = mongoose.model('Subtask',subtaskSchema);

export default Subtask;