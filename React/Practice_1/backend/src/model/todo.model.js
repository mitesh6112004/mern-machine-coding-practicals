import mongoose from "mongoose";

const todoSchema = mongoose.Schema({
    todo : {
        type : String,
        required : true
    },
    status : {
        type : String,
        enum : ["pending","completed"],
        default : "pending"
    }
},{
    timestamps : true
})

const todo = mongoose.model("todo", todoSchema);
export default todo; 