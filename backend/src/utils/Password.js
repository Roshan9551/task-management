import bcrypt from "bcryptjs";

class Password{

    async hashPass(password){
        const salt = await bcrypt.genSalt(10)
        const bcryptPass = await bcrypt.hash(password,salt);

        return bcryptPass;

    }
    
    async comparePass(password,hashPassword){
        return await bcrypt.compare(password,hashPassword);

    }


}
export default Password




