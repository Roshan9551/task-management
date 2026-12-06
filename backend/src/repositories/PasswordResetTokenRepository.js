import PasswordResetModel from "../models/PasswordResetToken.model.js";

class PasswordResetTokenRepo {
  constructor(model) {
    this.model = PasswordResetModel;
  }
  // save or update reset Token
  async saveToken(userId, hashedToken, expiresAt) {
    return await this.model.findOneAndUpdate(
      { userId },
      { userId, token: hashedToken, expiresAt },
      { new: true, upsert: true },
    );
  }
  //find valid reset token
  async findValidToken(hashedToken) {
    return await this.model.findOne({
      token: hashedToken,
      expiresAt: { $gt: new Date() },
    });
  }
  //Delete reset token

  async deleteToken(userId) {
    return await this.model.deleteOne({ userId });
  }
}

export default PasswordResetTokenRepo;
