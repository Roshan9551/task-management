import jwt from "jsonwebtoken";
import config from "../config/index.js";
class generateToken{
    constructor (){
         this.secret_key = config.secret_key;
    }
    async createToken(payload){
        const token = await jwt.sign(
            payload,
            this.secret_key,
            {
                expiresIn : "1d"
            }
        )
        return token;
    }

}

 export default generateToken




