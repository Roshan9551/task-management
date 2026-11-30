import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
import projectRoutes from "./routes/projectroutes.js";
import taskRoutes from "./routes/tasksroutes.js";

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log("REQUEST:", req.method, req.url);
    next();
});

app.use("/api/projects", projectRoutes);
app.use("/api", taskRoutes);

app.listen(5001, () => {
    console.log("Server running on port 5001");
});