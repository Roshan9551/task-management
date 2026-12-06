import UserModel from "../models/User.js";

const UserRepository = {
  findById: async (userId) => {
    return await UserModel.findById(userId).select("-password");
  },
};

export default UserRepository;
