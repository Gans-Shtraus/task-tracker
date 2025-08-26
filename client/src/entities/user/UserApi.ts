import { axiosInstance } from "../../shared/lib/axiosInstance";

export interface User {
  name: string | null;
  id: number;
  username: string | null;
  email: string | null;
  role: "admin" | "user";
  sector:
    | "Бухгалтерия"
    | "Кадры"
    | "Главный инженер"
    | "ИТ"
    | "СБ"
    | "Отдел продаж"
    | "Прочие отделы";
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse<T> {
  data: T;
}

export interface SignUpData {
  username?: string;
  email: string;
  password: string;
  sector?: User["sector"];
}

export interface SignInCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
}

class UserApi {
  static async getAll(): Promise<User[]> {
    const response = await axiosInstance.get<ApiResponse<User[]>>("/auth");
    return response.data.data;
  }

  static async signUp(userData: SignUpData): Promise<AuthResponse> {
    const response = await axiosInstance.post<ApiResponse<AuthResponse>>(
      "/auth/signup",
      userData
    );
    return response.data.data;
  }

  static async signIn(credentials: SignInCredentials): Promise<AuthResponse> {
    const response = await axiosInstance.post<ApiResponse<AuthResponse>>(
      "/auth/signin",
      credentials
    );
    return response.data.data;
  }

  static async signOut(): Promise<void> {
    await axiosInstance.post("/auth/signout");
  }

  static async refreshTokens(): Promise<AuthResponse> {
    const response = await axiosInstance.post<ApiResponse<AuthResponse>>(
      "/auth/refresh-tokens"
    );
    return response.data.data;
  }
}

export default UserApi;
