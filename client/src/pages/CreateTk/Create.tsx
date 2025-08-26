import React, { useState } from "react";
import { useNavigate } from "react-router";
import s from "./style.module.css";
import TaskApi from "../../entities/task/TaskApi";
import type { TaskData } from "../../entities/task/TaskApi";

export default function CreateTask() {
  const navigate = useNavigate();

  const [form, setForm] = useState<TaskData>({
    title: "",
    desc: "",
    priority: "Не важное не срочное",
    status: "Не выполнено",
    customer_id: null,
    executor_id: null,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "customer_id" || name === "executor_id"
          ? value === ""
            ? null
            : Number(value)
          : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.title.trim() || !form.desc?.trim()) {
      alert("Пожалуйста, заполните обязательные поля: Название и Описание");
      return;
    }

    try {
      await TaskApi.create(form);
      alert("Задача успешно создана!");
      setForm({
        title: "",
        desc: "",
        priority: "Не важное не срочное",
        status: "Не выполнено",
        customer_id: null,
        executor_id: null,
      });
      navigate(-1);
    } catch (error) {
      console.error("Ошибка создания задачи:", error);
      alert("Ошибка при создании задачи");
    }
  };

  return (
    <>
      <button onClick={() => navigate(-1)}>Вернуться назад</button>
      <form className={s.container} onSubmit={handleSubmit}>
        <input
          name="title"
          type="text"
          placeholder="Название задачи"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          name="desc"
          type="text"
          placeholder="Описание"
          value={form.desc}
          onChange={handleChange}
          required
        />

        <select name="priority" value={form.priority} onChange={handleChange}>
          <option value="Важное срочное">Важное срочное</option>
          <option value="Важное не срочное">Важное не срочное</option>
          <option value="Не важное срочное">Не важное срочное</option>
          <option value="Не важное не срочное">Не важное не срочное</option>
        </select>

        <input
          name="customer_id"
          type="number"
          placeholder="ID заказчика"
          value={form.customer_id ?? ""}
          onChange={handleChange}
        />

        <input
          name="executor_id"
          type="number"
          placeholder="ID исполнителя"
          value={form.executor_id ?? ""}
          onChange={handleChange}
        />

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="В работе">В работе</option>
          <option value="Выполнено">Выполнено</option>
          <option value="Не выполнено">Не выполнено</option>
        </select>

        <button type="submit">Создать задачу</button>
      </form>
    </>
  );
}
