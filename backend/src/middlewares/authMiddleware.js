import jwt from "jsonwebtoken";
import config from "../config/index.js";

const verifyToken = async (req, res, next) => {
  try {
    const token = req.cookies.accessToken;

    if (!token) {
      return res.status(401).json({
        message: "Authentication failed",
      });
    }
    const decoded = jwt.verify(token, config.secret_key);
    req.userDecoded = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid token or token expired",
    });
  }
};

export default verifyToken;
