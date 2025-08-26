import React, { useState } from "react";
import styles from "./style.module.css";
import { useNavigate } from "react-router";
import UserApi from "../../../entities/user/UserApi";
import type {
  SignUpData,
  SignInCredentials,
} from "../../../entities/user/UserApi";

export default function SignIn() {
  const [isRegister, setIsRegister] = useState(false);
  const [inputs, setInputs] = useState({
    email: "",
    username: "",
    password: "",
  });
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const { email, username, password } = inputs;
      const signUpData: SignUpData = { email, username, password };
      await UserApi.signUp(signUpData);
      navigate("/home");
      window.location.reload();
    } catch (err: any) {
      setError(err.response?.data?.message || "Ошибка регистрации");
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const { email, password } = inputs;
      const signInData: SignInCredentials = { email, password };
      await UserApi.signIn(signInData);
      navigate("/home");
      window.location.reload();
    } catch (err: any) {
      setError(err.response?.data?.message || "Ошибка входа");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.box}>
        {isRegister ? (
          <>
            <h2>Регистрация</h2>
            <form className={styles.form} onSubmit={handleRegister}>
              <input
                name="username"
                type="text"
                placeholder="Имя пользователя"
                value={inputs.username}
                onChange={handleChange}
                required
              />
              <input
                name="email"
                type="email"
                placeholder="Email"
                value={inputs.email}
                onChange={handleChange}
                required
              />
              <input
                name="password"
                type="password"
                placeholder="Пароль"
                value={inputs.password}
                onChange={handleChange}
                required
              />
              <button type="submit" className={styles.button}>
                Зарегистрироваться
              </button>
            </form>
            <p>
              У вас уже есть аккаунт?{" "}
              <button
                className={styles.toggleBtn}
                onClick={() => {
                  setIsRegister(false);
                  setError(null);
                  setInputs({ email: "", username: "", password: "" });
                }}
              >
                Войти
              </button>
            </p>
          </>
        ) : (
          <>
            <h2>Вход</h2>
            <form className={styles.form} onSubmit={handleSignIn}>
              <input
                name="email"
                type="email"
                placeholder="Email"
                value={inputs.email}
                onChange={handleChange}
                required
              />
              <input
                name="password"
                type="password"
                placeholder="Пароль"
                value={inputs.password}
                onChange={handleChange}
                required
              />
              <button type="submit" className={styles.button}>
                Войти
              </button>
            </form>
            <p>
              Нет аккаунта?{" "}
              <button
                className={styles.toggleBtn}
                onClick={() => {
                  setIsRegister(true);
                  setError(null);
                  setInputs({ email: "", username: "", password: "" });
                }}
              >
                Зарегистрироваться
              </button>
            </p>
          </>
        )}
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </div>
  );
}
