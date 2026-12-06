import dns from "node:dns"
dns.setServers(["8.8.8.8","8.8.4.4"])

import cors from "cors";
import cookieParser from "cookie-parser"
import express from "express";
import userRoutes from "../src/routes/usersRoutes.js"

import config from "./config/index.js"
import {connectDB} from "./config/db.js"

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
