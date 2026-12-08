import UserServices from "../services/UserServices.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";

class UserController {
  constructor() {
    this.userServices = new UserServices();
  }

  registerUsers = async (req, res) => {
    try {
      let avatarUrl = "";
      if(req.file){
        const result = await uploadToCloudinary(req.file.path);
        avatarUrl = result.secure_url;

      }
      const { name, email, avatar, password } = req.body;

      const createUser = await this.userServices.registerUser({
        name,
        email,
        password,
        avatar :avatarUrl,
      });

      return res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: createUser,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  };

  loginUser = async (req, res) => {
    try {
      const { email, password } = req.body;
      const logUser = await this.userServices.loginUser(email, password);
      res.cookie("accessToken", logUser.token, {
        httpOnluy: true,
        secure: false,
        sameSite: "lax",
        maxAge: 15 * 24 * 60,
        path: "/",
      });
      res.status(200).json({
        success: true,
        message: "User login successfully",
        data: logUser.user,
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: `Error logging the user ${error.message}`,
      });
    }
  };

  logoutUser = async (req, res) => {
    try {
      res.clearCookie("accessToken", {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        path: "/",
      });
      return res.status(200).json({
        success: true,
        message: "Logout successfully",
      });
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Error logging out",
        error: error.message,
      });
    }
  };

  forgetPassword = async (req, res) => {
    try {
      const { email } = req.body;

      await this.userServices.forgetPassword(email);

      return res.status(200).json({
        success: true,
        message: "If the account exists, a reset email will be sent.",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `Error from controller forget-password${error.message}`,
      });
    }
  };

  resetPassword = async (req, res) => {
    try {
      const { token, newPassword } = req.body;
      console.log("Reset Token from the reset password ", token);

      if (!token) {
        return res.json({
          message: "Token didnt get..",
        });
      }
      console.log("Reset token", token);
      await this.userServices.resetPassword(token, newPassword);

      res.status(200).json({
        success: true,
        message: "Password reset successfully",
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: `error from the controller ${error.message}`,
      });
    }
  };
}

export default UserController;