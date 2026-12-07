import { updateUserProfile } from "../controllers/UserController.js";
import UserModel from "../models/Users.js";

const UserRepository = {
  findById: async (userId) => {
    return await UserModel.findById(userId).select("-password");
  },
  findAll: async (filter) => {
    return await UserModel.find(filter).select("-password");
  },
  create: async (userData) => {
    return await UserModel.create(userData);
  },
  findByEmail: async (email) => {
    return await UserModel.findOne({ email });
  },
  updateUserProfile: async (userId, profileData) => {
    return await UserModel.findByIdAndUpdate(userId, profileData, {
      returnDocument: "after",
      runValidators: true,
    }).select("-password");
  },
  updateUserRole: async (userId, role) => {
    return await UserModel.findByIdAndUpdate(
      userId,
      { role },
      {
        returnDocument: "after",
        runValidators: true,
      },
    ).select("-password");
  },
  updateStatus: async (userId, accountStatus) => {
    return await UserModel.findByIdAndUpdate(
      userId,
      { accountStatus },
      {
        returnDocument: "after",
        runValidators: true,
      },
    ).select("-password");
  },
  deleteById: async (userId) => {
    return await UserModel.findByIdAndDelete(userId);
  },
};

export default UserRepository;
