const router = require("express").Router();
const UserController = require("../controllers/User.Controller");

// Регистрация нового пользователя
router.post("/signup", UserController.signUp);

// Вход пользователя
router.post("/signin", UserController.signIn);

// Выход пользователя
router.post("/signout", UserController.signOut);

// Обновление токенов
router.post("/refresh-tokens", UserController.refreshTokens);

// Получение всех пользователей
router.get("/", UserController.getAll);

// Получение пользователя по id
router.get("/:id", UserController.getById);

module.exports = router;
