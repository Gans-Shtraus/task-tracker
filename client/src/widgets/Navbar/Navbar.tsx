import { useState, useCallback } from "react";
import { NavLink, useNavigate } from "react-router";
import UserApi from "../../entities/user/UserApi";
import type { User } from "../../entities/user/UserApi";
import s from "./style.module.css";

export default function Navbar({ user }: { user: User | null }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const exit = useCallback(async () => {
    await UserApi.signOut();
    document.cookie = "refreshToken=; max-age=0; path=/;";
    navigate("/signIn");
  }, [navigate]);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      <button
        className={s.hamburger}
        aria-label="Toggle menu"
        onClick={toggleMenu}
      >
        ☰
      </button>
      <div className={`${s.container} ${isOpen ? s.open : ""}`}>
        <div className={s.name}>Hello {user?.username}</div>
        <div className={s.name}>Ваш ID {user?.id}</div>
        {user?.role === "admin" && (
          <>
            <NavLink to="/create" className={s.link} onClick={closeMenu}>
              Создать задачу
            </NavLink>
            <NavLink to="/alltasks" className={s.link} onClick={closeMenu}>
              Все задачи
            </NavLink>
            <NavLink to="/allexecutors" className={s.link} onClick={closeMenu}>
              Все сотрудники
            </NavLink>
          </>
        )}

        <NavLink to="/mytasks" className={s.link} onClick={closeMenu}>
          Мои задачи
        </NavLink>
        <NavLink to="/home" className={s.link} onClick={closeMenu}>
          Полезные виджеты
        </NavLink>

        <button
          onClick={() => {
            exit();
            closeMenu();
          }}
          className={s.link}
          style={{ background: "none", border: "none", textDecoration: "none" }}
        >
          выход
        </button>
      </div>
    </>
  );
}
