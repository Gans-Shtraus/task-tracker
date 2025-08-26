const { Task, User } = require("../db/models");

class TaskService {
  // Создание задачи
  static async create(taskData) {
    return Task.create(taskData);
  }

  // Получение всех задач с подгрузкой заказчика и исполнителя
  static async getAll() {
    return Task.findAll({
      include: [
        {
          model: User,
          as: "customer",
          attributes: ["id", "username", "email"],
        },
        {
          model: User,
          as: "executor",
          attributes: ["id", "username", "email"],
        },
      ],
    });
  }

  // Получение задачи по id
  static async getById(id) {
    return Task.findByPk(id, {
      include: [
        {
          model: User,
          as: "customer",
          attributes: ["id", "username", "email"],
        },
        {
          model: User,
          as: "executor",
          attributes: ["id", "username", "email"],
        },
      ],
    });
  }

  // Обновление задачи
  static async update(id, taskData) {
    const task = await Task.findByPk(id);
    if (!task) throw new Error("Task not found");
    return task.update(taskData);
  }

  // Удаление задачи
  static async delete(id) {
    const task = await Task.findByPk(id);
    if (!task) throw new Error("Task not found");
    return task.destroy();
  }
}

module.exports = TaskService;
