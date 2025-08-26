import { axiosInstance } from "../../shared/lib/axiosInstance";

// Интерфейс задачи согласно вашей миграции
export interface Task {
  id: number;
  title: string;
  desc?: string;
  priority?:
    | "Важное срочное"
    | "Важное не срочное"
    | "Не важное срочное"
    | "Не важное не срочное";
  customer_id?: number | null;
  executor_id?: number | null;
  status?: "Выполнено" | "Не выполнено" | "В работе";
  createdAt: string;
  updatedAt: string;
}

// Универсальный интерфейс для API ответа с полем data
interface ApiResponse<T> {
  data: T;
}

// Данные для создания/обновления задачи
export interface TaskData {
  title: string;
  desc?: string;
  priority?: Task["priority"];
  customer_id?: number | null;
  executor_id?: number | null;
  status?: Task["status"];
}

class TaskApi {
  static async getAll(): Promise<Task[]> {
    const response = await axiosInstance.get<ApiResponse<Task[]>>("/tasks");
    return response.data.data; // Два data: axios response + ваше поле data
  }

  static async getById(id: number): Promise<Task> {
    const response = await axiosInstance.get<ApiResponse<Task>>(`/tasks/${id}`);
    return response.data.data;
  }

  static async create(taskData: TaskData): Promise<Task> {
    const response = await axiosInstance.post<ApiResponse<Task>>(
      "/tasks",
      taskData
    );
    return response.data.data;
  }

  static async update(id: number, taskData: TaskData): Promise<Task> {
    const response = await axiosInstance.put<ApiResponse<Task>>(
      `/tasks/${id}`,
      taskData
    );
    return response.data.data;
  }

  static async delete(id: number): Promise<void> {
    await axiosInstance.delete(`/tasks/${id}`);
  }
}

export default TaskApi;
