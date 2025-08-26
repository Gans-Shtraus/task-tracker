import { useEffect, useState } from "react";
import TaskApi from "../../entities/task/TaskApi";
import type { User } from "../../entities/user/UserApi";
import type { Task } from "../../entities/task/TaskApi";
import s from "./style.module.css";

const statusOptions = ["Все", "Выполнено", "Не выполнено", "В работе"];

export default function Mytasks({ user }: { user: User | null }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("Все");

  useEffect(() => {
    async function fetchMyTasks() {
      const allTasks = await TaskApi.getAll();
      const myTasks = allTasks.filter(
        (task: Task) => task.executor_id === user?.id
      );
      setTasks(myTasks);
    }

    if (user?.id) {
      fetchMyTasks();
    }
  }, [user?.id]);

  const handleStatusChange = async (
    taskId: number,
    newStatus: Task["status"]
  ) => {
    try {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === taskId ? { ...task, status: newStatus } : task
        )
      );
      await TaskApi.update(taskId, { status: newStatus });
    } catch (error) {
      console.error("Ошибка при обновлении статуса задачи", error);
    }
  };

  // Фильтруем задачи согласно выбранному статусу
  const filteredTasks =
    statusFilter === "Все"
      ? tasks
      : tasks.filter((task) => task.status === statusFilter);

  return (
    <div className={s.taskList}>
      <div className={s.filterContainer}>
        <label htmlFor="statusFilter">Фильтр по статусу: </label>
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
      </div>

      {filteredTasks.length === 0 ? (
        <div className={s.noTasksMessage}>Нет задач, назначенных вам</div>
      ) : (
        filteredTasks.map((task: Task) => (
          <div key={task.id} className={s.taskItem}>
            <div>
              <strong>ID:</strong> {task.id}
            </div>
            <div>
              <strong>Название:</strong> {task.title}
            </div>
            <div>
              <strong>Описание:</strong> {task.desc || "-"}
            </div>
            <div>
              <strong>Приоритет:</strong> {task.priority || "-"}
            </div>
            <div>
              <strong>Статус:</strong>{" "}
              <select
                value={task.status || ""}
                onChange={(e) =>
                  handleStatusChange(task.id, e.target.value as Task["status"])
                }
              >
                <option value="" disabled>
                  Выберите статус
                </option>
                {statusOptions
                  .filter((s) => s !== "Все")
                  .map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <strong>Создано:</strong>{" "}
              {new Date(task.createdAt).toLocaleString()}
            </div>
            <div>
              <strong>Обновлено:</strong>{" "}
              {new Date(task.updatedAt).toLocaleString()}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
