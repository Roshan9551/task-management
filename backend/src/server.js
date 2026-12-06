import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser"
import config from "./config/index.js"
import {connectDB} from "./config/db.js"
import projectRoutes from "./routes/projectroutes.js";
import taskRoutes from "./routes/tasksroutes.js";
import userRoutes from "../src/routes/usersRoutes.js"

dotenv.config();

connectDB();

const app = express();

app.use(cors(
    {origin : config.cors,
    methods : ['GET','POST','PUT', 'DELETE']}
))

app.use(cookieParser());
app.use(express.urlencoded({
    extended : true
}))
app.use(express.json());


app.use("/api",userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api", taskRoutes);

app.get("/",(req,res) => {
    res.json({
        success : true
    })
})

const StartServer = async() =>{
    try {
        await connectDB();
        app.listen(config.port, (req, res) => {
    console.log("Server running at port : ",config.port)
});

    } catch (error) {
    console.log("Failed to start the server", error);
    process.exit(1);
    }
}

StartServer();