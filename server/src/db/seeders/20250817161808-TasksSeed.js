"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "Tasks",
      [
        {
          title: "Настройка сервера",
          desc: "Провести установку и настройку нового сервера",
          priority: "Важное срочное",
          customer_id: 1, // Иван Иванов (admin)
          executor_id: 3, // Алексей Смирнов
          status: "В работе",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          title: "Подготовка финансового отчёта",
          desc: "Собрать данные и подготовить отчёт за квартал",
          priority: "Важное не срочное",
          customer_id: 2, // Мария Петрова
          executor_id: 2, // Мария Петрова выполняет сама
          status: "Не выполнено",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          title: "Обучение отдела продаж",
          desc: "Провести тренинг по новым продуктам",
          priority: "Не важное срочное",
          customer_id: 1, // админ
          executor_id: 3,
          status: "Выполнено",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Tasks", null, {});
  },
};
