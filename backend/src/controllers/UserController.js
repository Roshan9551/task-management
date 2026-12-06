import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import UserModel from "../models/Users.js";

class UserController {
  async getAllUsers(req, res) {
    try {
      const { name, email, role, accountStatus } = req.query;

      const filter = {};
      if (name) filter.name = { $regex: name, $options: "i" };
      if (email) filter.email = { $regex: email, $options: "i" };
      if (role) filter.role = role;
      if (accountStatus) filter.accountStatus = accountStatus;

      const users = await UserModel.find(filter).select("-password");

      res.status(200).json({
        success: true,
        count: users.length,
        users,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch users",
        error: error.message,
      });
    }
  }

  async getUserById(req, res) {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid user ID",
        });
      }

      const user = await UserModel.findById(req.params.id).select("-password");

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      res.status(200).json({ success: true, user });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch user",
        error: error.message,
      });
    }
  }

  async createUser(req, res) {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({
          success: false,
          message: "Name, email and password are required",
        });
      }

      const existingUser = await UserModel.findOne({ email });
      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: "User with this email already exists",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = await UserModel.create({
        name,
        email,
        password: hashedPassword,
      });

      const userResponse = newUser.toObject();
      delete userResponse.password;

      res.status(201).json({
        success: true,
        message: "User created successfully",
        user: userResponse,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to create user",
        error: error.message,
      });
    }
  }

  async updateUserProfile(req, res) {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid user ID",
        });
      }

      const { name, email, password } = req.body;
      const updates = {};

      if (name) updates.name = name;

      if (email) {
        const emailTaken = await UserModel.findOne({
          email,
          _id: { $ne: req.params.id },
        });
        if (emailTaken) {
          return res.status(409).json({
            success: false,
            message: "Another user already uses this email",
          });
        }
        updates.email = email;
      }

      if (password) updates.password = await bcrypt.hash(password, 10);

      if (Object.keys(updates).length === 0) {
        return res.status(400).json({
          success: false,
          message: "Provide at least one of: name, email, password",
        });
      }

      const user = await UserModel.findByIdAndUpdate(req.params.id, updates, {
        returnDocument: "after",
        runValidators: true,
      }).select("-password");

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to update profile",
        error: error.message,
      });
    }
  }

  async updateUserRole(req, res) {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid user ID",
        });
      }

      const { role } = req.body;

      const updatedUser = await UserModel.findByIdAndUpdate(
        req.params.id,
        { role },
        { returnDocument: "after", runValidators: true },
      ).select("-password");

      if (!updatedUser) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      res.status(200).json({
        success: true,
        message: "User role updated successfully",
        user: updatedUser,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to update user role",
        error: error.message,
      });
    }
  }

  async updateUserStatus(req, res) {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid user ID",
        });
      }

      const { accountStatus } = req.body;

      const updatedUser = await UserModel.findByIdAndUpdate(
        req.params.id,
        { accountStatus },
        { returnDocument: "after", runValidators: true },
      ).select("-password");

      if (!updatedUser) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      res.status(200).json({
        success: true,
        message: "User account status updated successfully",
        user: updatedUser,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to update user account status",
        error: error.message,
      });
    }
  }

  async deleteUser(req, res) {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid user ID",
        });
      }

      const deletedUser = await UserModel.findByIdAndDelete(req.params.id);

      if (!deletedUser) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      res.status(200).json({
        success: true,
        message: "User deleted successfully",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to delete user",
        error: error.message,
      });
    }
  }
}

export default UserController;
