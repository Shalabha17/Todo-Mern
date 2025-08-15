const express= require('express');
const mongoose = require ('mongoose');
const cors = require('cors');
require('dotenv').config(); //load env file
const TodoModel=require('./Models/Todo.js')

const app=express()
app.use(cors())
app.use(express.json())

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log(" MongoDB Atlas connected"))
.catch(err => console.error(" MongoDB connection error:", err));



app.get('/get',(req,res)=>{
  TodoModel.find()
  .then(result=>res.json(result))
  .catch(err=>res.json(err))
})

/*app.put('/update/:id',(req,res)=>{
  const {id}=req.params;
  TodoModel.findByIdAndUpdate({_id:id},{done:true})
  .then(result=>res.json(result))
  .catch(err=>res.json(err))
})*/

app.put('/update/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const todo = await TodoModel.findById(id);
    if (!todo) return res.status(404).json({ message: "Todo not found" });

    todo.done = !todo.done;  // 🔁 Toggle done
    await todo.save();

    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
 app.delete('/delete/:id', (req,res)=>{
  const {id}=req.params;
  TodoModel.findByIdAndDelete({_id:id},{done:true})
  .then(result=>res.json(result))
  .catch(err=>res.json(err))
 })
app.post('/add',(req,res)=>{
    const task =req.body.task;
     TodoModel.create({
       task:task
     })
    .then(result => res.json(result))
    .catch(err => res.status(500).json({ error: err.message }));

})


app.listen(3001,()=>{
    console.log('server is running on port 3001')
})