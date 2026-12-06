import UserRepository from "../repositories/userRepository.js";
import crypto from "crypto";
import UserModel from "../models/Users.js";
import Password from "../utils/Password.js";
import GenerateToken from "../utils/generateToken.js";
import PasswordResetTokenRepo from "../repositories/PasswordResetTokenRepository.js";
import sendResetEmail from "../utils/email.js"
class UserServices {
  constructor() {
    this.userRepo = new UserRepository(UserModel);
    this.Password = new Password();
    this.generateToken = new GenerateToken();
    this.passwordResetTokenRepo = new PasswordResetTokenRepo();

  }

  async registerUser(user) {
    const existingUser = await this.userRepo.findUserByEmail(user.email);
    if (existingUser) {
      throw new Error("Email already exists");
    }
    const hashPass = await this.Password.hashPass(user.password);
    console.log("Hash password : ", hashPass);
    const userData = {
      ...user,
      password: hashPass,
    };

    const userRegister = await this.userRepo.createUsers(userData);
    console.log("UserResgister : ", userRegister);
    if (!userRegister) {
      throw new Error("User connection failed");
    }
    return userRegister;
  }

  async loginUser(email, password) {
    const existingUser = await this.userRepo.findUserByEmail(email);

    if (!existingUser) {
      throw new Error("User not found");
    }
    const isMatch = await this.Password.comparePass(
      password,
      existingUser.password,
    );
    if (!isMatch) {
      throw new Error("Invaid password..");
    }
    const payload = {
      userID: existingUser._id,
      email: existingUser.email,
    };
    const token = await this.generateToken.createToken(payload);
    return {
      user: {
        id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
        role: existingUser.role,
      },
      token,
    };
  }
  async forgetPassword(email) {
    const existingUser = await this.userRepo.findUserByEmail(email);
    console.log("User found:", existingUser ? existingUser.email : "Not found");
    if (!existingUser) {
      return;
    }
    //generate original random token
    const resetToken = crypto.randomBytes(32).toString("hex");
    console.log("Reset token.. yess", resetToken);

    //hash the original reset token
    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");
    console.log("Hashed Token : ", hashedToken);
    //set token expiry (10 minutes)
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    //saved hashToken and userId in the mongoDB

    await this.passwordResetTokenRepo.saveToken(
      existingUser._id,
      hashedToken,
      expiresAt,
    );

    //create reset URL
    const resetURL = new URL(
      // new URL(path, baseURL);
      // First argument: The path or URL you want to open.
      // Second argument: The base URL where that path belongs.
      "/reset-password",
      process.env.FRONTEND_URL,
    );
    resetURL.searchParams.set("token", resetToken);
    //sent original token throug email
    console.log("Sending reset email to:", existingUser.email);

    await sendResetEmail(existingUser.email, resetURL.toString());
    console.log("Reset email sent successfully");
    return true;
  }

  async resetPassword(token, newPassword) {
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    console.log("Hash Token:", hashedToken);

    const resetRecord =
      await this.passwordResetTokenRepo.findValidToken(hashedToken);

    if (!resetRecord) {
      throw new Error("Invalid or expired reset token");
    }

    const hashedPassword = await this.Password.hashPass(newPassword);

    await this.userRepo.updatePassword(resetRecord.userId, hashedPassword);

    await this.passwordResetTokenRepo.deleteToken(resetRecord.userId);

    return true;
  }
}

export default UserServices;


