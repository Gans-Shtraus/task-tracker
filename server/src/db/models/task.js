"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Task extends Model {
    static associate(models) {
      Task.belongsTo(models.User, {
        as: "customer",
        foreignKey: "customer_id",
      });
      Task.belongsTo(models.User, {
        as: "executor",
        foreignKey: "executor_id",
      });
    }
  }
  Task.init(
    {
      title: DataTypes.STRING,
      desc: DataTypes.STRING,
      customer_id: DataTypes.NUMBER,
      executor_id: DataTypes.NUMBER,
      priority: DataTypes.ENUM(
        "Важное срочное",
        "Важное не срочное",
        "Не важное срочное",
        "Не важное не срочное"
      ),
      status: DataTypes.ENUM("Выполнено", "Не выполнено", "В работе"),
    },
    {
      sequelize,
      modelName: "Task",
    }
  );
  return Task;
};
