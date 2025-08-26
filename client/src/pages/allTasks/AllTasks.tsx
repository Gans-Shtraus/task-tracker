import { useEffect, useState } from "react";
import TaskApi from "../../entities/task/TaskApi";
import s from "./style.module.css";
import type { Task } from "../../entities/task/TaskApi";

const statusOptions = ["Все", "Выполнено", "Не выполнено", "В работе"];
const priorityOptions = [
  "Все",
  "Важное срочное",
  "Важное не срочное",
  "Не важное срочное",
  "Не важное не срочное",
];

export default function AllTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("Все");
  const [executorFilter, setExecutorFilter] = useState<string>("");
  const [priorityFilter, setPriorityFilter] = useState<string>("Все");

  const getAll = async () => {
    const tasksArray = await TaskApi.getAll();
    setTasks(tasksArray);
  };

  const deleteTask = async (id: number) => {
    await TaskApi.delete(id);
    await getAll();
  };

  useEffect(() => {
    getAll();
  }, []);

  const filteredTasks = tasks.filter((task) => {
    const statusMatch = statusFilter === "Все" || task.status === statusFilter;
    const executorMatch =
      executorFilter === "" || String(task.executor_id) === executorFilter;
    const priorityMatch =
      priorityFilter === "Все" || task.priority === priorityFilter;
    return statusMatch && executorMatch && priorityMatch;
  });

  // Уникальные исполнители для фильтра
  const uniqueExecutors = Array.from(
    new Set(tasks.map((task) => task.executor_id).filter((id) => id != null))
  ) as number[];

  return (
    <div className={s.container}>
      <div className={s.filterRow}>
        <label htmlFor="statusFilter">Статус: </label>
        <select
          id="statusFilter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <label htmlFor="executorFilter" style={{ marginLeft: 10 }}>
          Исполнитель:
        </label>
        <select
          id="executorFilter"
          value={executorFilter}
          onChange={(e) => setExecutorFilter(e.target.value)}
        >
          <option value="">Все</option>
          {uniqueExecutors.map((id) => (
            <option key={id} value={String(id)}>
              {id}
            </option>
          ))}
        </select>

        <label htmlFor="priorityFilter" style={{ marginLeft: 10 }}>
          Важность:
        </label>
        <select
          id="priorityFilter"
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          {priorityOptions.map((priority) => (
            <option key={priority} value={priority}>
              {priority}
            </option>
          ))}
        </select>
      </div>

      {filteredTasks.map((el) => (
        <div key={el.id} className={s.taskCard}>
          <div className={s.taskField}>
            <strong>ID:</strong> {el.id}
          </div>
          <div className={s.taskField}>
            <strong>Название:</strong> {el.title}
          </div>
          <div className={s.taskField}>
            <strong>Описание:</strong> {el.desc || "-"}
          </div>
          <div className={s.taskField}>
            <strong>Приоритет:</strong> {el.priority || "-"}
          </div>
          <div className={s.taskField}>
            <strong>ID клиента:</strong> {el.customer_id ?? "-"}
          </div>
          <div className={s.taskField}>
            <strong>ID исполнителя:</strong> {el.executor_id ?? "-"}
          </div>
          <div className={s.taskField}>
            <strong>Статус:</strong> {el.status || "-"}
          </div>
          <div className={s.taskField}>
            <strong>Создано:</strong> {new Date(el.createdAt).toLocaleString()}
          </div>
          <div className={s.taskField}>
            <strong>Обновлено:</strong>{" "}
            {new Date(el.updatedAt).toLocaleString()}
          </div>
          <div className={s.buttonsRow}>
            <button>Изменить</button>
            <button className={s.delete} onClick={() => deleteTask(el.id)}>
              Удалить
            </button>
          </div>
        </div>
      ))}
      {filteredTasks.length === 0 && <div>Нет задач по выбранным фильтрам</div>}
    </div>
  );
}
