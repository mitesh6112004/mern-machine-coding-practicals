import express from "express";
import todoRoutes from "../routes/todo.routes.js"
import cors from "cors"

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/todo", todoRoutes);

export default app; 