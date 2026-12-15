import todo from "../model/todo.model.js"

export const addTodo = async (req,res) => {
    try {
        const { todo : todoTitle } = req.body;

        if (!todoTitle.trim()) {
          return res.status(400).json({
            status: false,
            message: "Todo value is required",
          });
        }

        const isAvailable = await todo.findOne({
          todo: todoTitle,
        });

        if(isAvailable) {
            return res.status(409).json({
                status: false,
                message : "This todo already exists"
            })
        }

        const createdTodo = await todo.create({ todo : todoTitle});

        return res.status(201).json({
            status : true,
            message : "Todo Created Successfully",
            data : {
                todo : createdTodo
            }
        })


    } catch (error) {
        return res.status(500).json({
            status : false,
            message : "Internal Server error"
        })
    }
}

export const getAllTodo = async (req,res) => {
    try {
        
        const todos = await todo.find();

        return res.status(200).json({
            status : true, 
            data : todos
        })

    } catch (error) {
        return res.status(500).json({
            status : false, 
            message : "Internal Server error"
        })
    }
}

export const updateTodo = async (req,res) => {
    try {
        const { todo : todoTitle } = req.body;
        const { id } = req.params ;

        if(!todoTitle){
            return res.status(400).json({
                status : false, 
                message : "todo is required for update"
            })
        }

        const singleTodo = await todo.findByIdAndUpdate(id,{
            todo : todoTitle
        },{
            new : true
        })

        if(!singleTodo) {
            return res.status(404).json({
                status : false, 
                message : "todo is not exist"
            })
        }

        return res.status(200).json({
            status : true, 
            message : "Todo is updated",
            data : {
                todo : singleTodo.todo
            }
        })


    } catch (error) {
        return res.status(500).json({
            status : false,
            message : "Internal Server error"
        })
    }
}

export const deleteTodo = async (req,res) => {
    try {
        const { id } = req.params;

       const deletedTodo =  await todo.findByIdAndDelete(id);

       if(!deletedTodo){ 
        return res.status(404).json({
            status : false,
            message: "Todo is not exist"
        })
       }

        return res.status(200).json({
            status : true,
            message : "Todo Delete Successfully"
        })

    } catch (error) {
        return res.status(500).json({
            status : false,
            message : "Internal Server error"
        })
    }
}