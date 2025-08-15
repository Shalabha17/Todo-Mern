const mongoose = require('mongoose')


// Define a Mongoose Schema and Model
const TodoSchema = new mongoose.Schema({
  task: String,
  done:{
    type:Boolean,
    default:false
  }
});
const TodoModel = mongoose.model('todos', TodoSchema);
module.exports =TodoModel