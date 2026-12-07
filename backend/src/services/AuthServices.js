import AuthRepository from "../repositories/AuthRepository.js";
import UserModel from "../models/Users.js";
import Password from "../utils/Password.js";
import GenerateToken from "../utils/generateToken.js";

class AuthServices{

    constructor(){
        this.authRepo = new AuthRepository(UserModel);
        this.Password = new Password();
        this.generateToken = new GenerateToken();

    }

    async registerUser(user){

        const existingUser = await this.authRepo.findUserByEmail(user.email);
        if(existingUser){
            throw new Error("Email already exists")
        }
        const hashPass = await this.Password.hashPass(user.password);
        console.log("Hash password : ",hashPass)
        const userData = {
            ...user,
            password : hashPass
        }

        const userRegister = await this.authRepo.createUsers(userData);
        console.log("UserRegister : ",userRegister)
        if(!userRegister){
            throw new Error("User connection failed");
        }
        return userRegister

    }

    async loginUser(email,password){
        const existingUser = await this.authRepo.findUserByEmail(email);

        if(!existingUser){
            throw new Error("User not found");
        }
        const isMatch = await this.Password.comparePass(password,existingUser.password)
        if(!isMatch){
            throw new Error("Invaid password..");
        }
        const payload = {
            userID : existingUser._id,
            email : existingUser.email
        }
        const token = await this.generateToken.createToken(payload);
        return {   
              user : { 
               id : existingUser._id,
                name : existingUser.name,
                email : existingUser.email,
                role : existingUser.role
            },
            token
            }
    }

}

export default AuthServices;


