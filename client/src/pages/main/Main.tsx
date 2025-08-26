import s from "./style.module.css";
import { useNavigate } from "react-router";

export default function Main() {
  const navigate = useNavigate();
  return (
    <div className={s.container}>
      <div className={s.contentBox}>
        <h1 className={s.title}>Добро пожаловать!</h1>
        <p className={s.subtitle}>
          Создайте аккаунт, чтобы получить доступ ко всем функциям.
        </p>
        <button className={s.registerBtn} onClick={() => navigate("/signIn")}>
          Зарегистрироваться
        </button>
      </div>
    </div>
  );
}
