
class UserRepository {
  constructor(model) {
    this.model = model;
  }
  async createUsers(user) {
    return await this.model.create(user);
  }
  async findUserByEmail(email) {
    return await this.model.findOne({ email: email });
  }
  async updatePassword(userId, hashedPassword) {
    return await this.model.findByIdAndUpdate(
      userId,
      {
        password: hashedPassword,
      },
      {
        new: true,
      },
    );
  }
}
export default UserRepository;

