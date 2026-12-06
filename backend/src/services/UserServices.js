import UserRepository from "../repositories/userRepository.js";
import UserModel from "../models/Users.js";
import Password from "../utils/Password.js";
import GenerateToken from "../utils/generateToken.js";

class UserServices{

    constructor(){
        this.userRepo = new UserRepository(UserModel);
        this.Password = new Password();
        this.generateToken = new GenerateToken();

    }

    async registerUser(user){

        const existingUser = await this.userRepo.findUserByEmail(user.email);
        if(existingUser){
            throw new Error("Email already exists")
        }
        const hashPass = await this.Password.hashPass(user.password);
        console.log("Hash password : ",hashPass)
        const userData = {
            ...user,
            password : hashPass
        }

        const userRegister = await this.userRepo.createUsers(userData);
        console.log("UserResgister : ",userRegister)
        if(!userRegister){
            throw new Error("User connection failed");
        }
        return userRegister

    }

    async loginUser(email,password){
        const existingUser = await this.userRepo.findUserByEmail(email);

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

export default UserServices;


