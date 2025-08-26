const TaskService = require("../services/Task.service");
const formatResponse = require("../utils/formatResponse");

class TaskController {
  static async create(req, res) {
    try {
      const task = await TaskService.create(req.body);
      res.status(201).json(formatResponse(201, "Задача создана", task));
    } catch (error) {
      res
        .status(500)
        .json(formatResponse(500, "Ошибка сервера", null, error.message));
    }
  }

  static async getAll(req, res) {
    try {
      const tasks = await TaskService.getAll();
      res.status(200).json(formatResponse(200, "Список задач", tasks));
    } catch (error) {
      res
        .status(500)
        .json(formatResponse(500, "Ошибка сервера", null, error.message));
    }
  }

  static async getById(req, res) {
    try {
      const task = await TaskService.getById(req.params.id);
      if (!task) {
        return res.status(404).json(formatResponse(404, "Задача не найдена"));
      }
      res.status(200).json(formatResponse(200, "Задача найдена", task));
    } catch (error) {
      res
        .status(500)
        .json(formatResponse(500, "Ошибка сервера", null, error.message));
    }
  }

  static async update(req, res) {
    try {
      const task = await TaskService.update(req.params.id, req.body);
      res.status(200).json(formatResponse(200, "Задача обновлена", task));
    } catch (error) {
      if (error.message === "Task not found") {
        return res.status(404).json(formatResponse(404, error.message));
      }
      res
        .status(500)
        .json(formatResponse(500, "Ошибка сервера", null, error.message));
    }
  }

  static async delete(req, res) {
    try {
      await TaskService.delete(req.params.id);
      res.status(200).json(formatResponse(200, "Задача удалена"));
    } catch (error) {
      if (error.message === "Task not found") {
        return res.status(404).json(formatResponse(404, error.message));
      }
      res
        .status(500)
        .json(formatResponse(500, "Ошибка сервера", null, error.message));
    }
  }
}

module.exports = TaskController;
