import UserServices from "../services/UserServices.js";

class UserController{
    constructor(){
        this.userServices = new UserServices();

    }

     registerUsers = async(req,res) => {
        try {
             const { name, email, avatar, password } = req.body;

             const createUser = await this.userServices.registerUser({
               name,
               email,
               password,
               avatar,
             });

             return res.status(201).json({
               success: true,
               message: "User registered successfully",
               data: createUser,
             });
        } catch (error) {
            return res.status(400).json({
                success :false,
                message : error.message
            })
        }
    }

    loginUser = async(req,res) => {
       try {
         const { email, password } = req.body;
         const logUser = await this.userServices.loginUser(
           email,
           password,
         );   
         res.cookie("accessToken",logUser.token,{
          httpOnluy : true,
          secure : false,
          sameSite : "lax",
          maxAge : 15*24*60,
          path : "/"
         })      
         res.status(200).json({
           success: true,
           message: "User login successfully",
           data: logUser.user
         });
         
       } catch (error) {
        res.status(401).json({
          success: false,
          message: `Error logging the user ${error.message}`,
        });
       }
    }

    logoutUser = async(req,res) => {
      try {
        res.clearCookie("accessToken",{
          httpOnly : true,
          secure : false,
          sameSite : "lax",
          path : "/"
        })
        return res.status(200).json({
          success : true,
          message : "Logout successfully"
        })
      } catch (error) {
       return res.status(401).json({
        success : false,
        message : "Error logging out",
        error : error.message
       })
      }
    }
}

export default UserController;