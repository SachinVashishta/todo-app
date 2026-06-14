const  Todo = require('../Models/Todo');


exports.CretaeTodo = async (req,res)=>{
    try{
        const { title, content, featured} = req.body;
        if(!title || !content) return res.status(400).json({message:'fill the fields'})
            await Todo.create({title,content,featured})
        res.status(201).json({message:'submiited todo successfull'})
    }catch(error){
        console.log(error,'error on CreateTodo')
    }
}

exports.getTodo = async(req,res)=>{
    try{
       const {search} =req.query;
       const filter = {}
       if(search && search.trim() !== ''){
        filter.$or = [
            {title:{$regex:search,$options:'i'}},
            {content:{$regex:search, $options:'i'}}
        ]
       }
      const todos = await Todo.find(filter).sort({featured:-1})
      res.status(200).json({todos})
       
    }catch(error){
        console.log(error,'error on getTodo')
    }
}

exports.deleteTodo=async(req,res) =>{
    try{
        const {id} =req.params;
        
        const deletetodo = await Todo.findByIdAndDelete(id)
        res.json(deletetodo)
    }catch(error){
        console.log(error,'error on delete')
    }
}

exports.updatetodo = async (req,res) =>{
    try{
        const {id} = req.params;
        const {title,content,featured} = req.body;

        const updatetodo = await Todo.findByIdAndUpdate(id,{
            title,content,featured
        },{returnDocument:'after'})
        res.json(updatetodo)
    }catch(error){
        console.log(error,'error on upatetodo')
    }
}