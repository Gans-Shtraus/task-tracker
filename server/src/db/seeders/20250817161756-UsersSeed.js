"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "Users",
      [
        {
          username: "Иван Иванов",
          email: "ivan.ivanov@example.com",
          password: "hashed_password_1",
          role: "admin",
          sector: "ИТ",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          username: "Мария Петрова",
          email: "maria.petrova@example.com",
          password: "hashed_password_2",
          role: "user",
          sector: "Бухгалтерия",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          username: "Алексей Смирнов",
          email: "aleksey.smirnov@example.com",
          password: "hashed_password_3",
          role: "user",
          sector: "Отдел продаж",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          username: "Пугачев Владислав",
          email: "pugachev.2013@yandex.ru",
          password:
            "$2b$10$7vLwIevvDfKchXZnFg9TOejrN.Z3R/CdIrMeN52iO4fgvB4LfrwbW",
          role: "admin",
          sector: "Главный инженер",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Users", null, {});
  },
};
