import UserModel from "../models/User.js";

const AuthRepository = {
  findById: async (userId) => {
    return await UserModel.findById(userId).select("-password");
  },
};

export default AuthRepository;
