const { User } = require("../db/models");

class UserService {
  // Создание нового пользователя
  static async create({ email, username, password }) {
    const user = await User.create({ email, username, password });
    return user;
  }

  // Получение пользователя по email
  static async getByEmail(email) {
    const user = await User.findOne({ where: { email } });
    return user;
  }

  // Получение пользователя по ID
  static async getById(id) {
    const user = await User.findByPk(id);
    return user;
  }

  // Обновление данных пользователя по ID
  static async update(id, updateData) {
    const user = await User.findByPk(id);
    if (!user) throw new Error("User not found");
    await user.update(updateData);
    return user;
  }

  // Удаление пользователя по ID
  static async delete(id) {
    const deletedCount = await User.destroy({ where: { id } });
    if (!deletedCount) throw new Error("User not found");
    return true;
  }

  // Проверка, является ли пользователь администратором
  static async isAdmin(id) {
    const user = await User.findByPk(id);
    if (!user) return false;
    return user.role === "admin";
  }

  // Получение списка пользователей с фильтрами
  static async getAll(filter = {}) {
    const users = await User.findAll({ where: filter });
    return users;
  }
}

module.exports = UserService;
