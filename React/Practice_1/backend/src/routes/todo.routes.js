import todo from "../model/todo.model.js";
import { Router } from "express";
import { addTodo, deleteTodo, getAllTodo, updateTodo } from "../controllers/todo.controllers.js";

const router = Router();

router.post("/addtodo", addTodo); 
router.get("/", getAllTodo);
router.patch("/updatetodo/:id",updateTodo);
router.delete("/deletetodo/:id", deleteTodo);

export default router; 