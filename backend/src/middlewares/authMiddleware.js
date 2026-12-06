<<<<<<< HEAD
=======

import UserModel from "../models/Users.js"
import jwt from "jsonwebtoken";
import config from "../config/index.js"
const verifyToken = async(req,res,next) => {
    try {
        const token = res.cookies.accessToken;

        if (!token) {
          return res.status(401).json({
            message: "Authentication failed",
          });
        }
        const decoded = jwt.verify(token, config.secret_key);
        console.log("Decoded verify token ... ", decoded);
        req.userDecoded = decoded;
        next();
    } catch (error) {
          return res.status(401).json({
            message : "Invalid token or token expired"
        })
    }
    }
}

export default verifyToken
>>>>>>> origin/alisha
