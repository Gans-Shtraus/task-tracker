const router = require("express").Router();
const TaskController = require("../controllers/Task.controller");

// Создать задачу
router.post("/", TaskController.create);

// Получить список всех задач
router.get("/", TaskController.getAll);

// Получить задачу по id
router.get("/:id", TaskController.getById);

// Обновить задачу по id
router.put("/:id", TaskController.update);

// Удалить задачу по id
router.delete("/:id", TaskController.delete);

module.exports = router;
