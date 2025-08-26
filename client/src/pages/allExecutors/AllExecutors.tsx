import { useEffect, useState } from "react";
import UserApi, { type User } from "../../entities/user/UserApi";
import s from "./style.module.css";

export default function AllExecutors() {
  const [users, setUsers] = useState<User[]>([]);

  const getAll = async () => {
    // Массив пользователей напрямую
    const data = await UserApi.getAll();
    setUsers(data); // просто data, а не data.data
  };

  useEffect(() => {
    getAll();
  }, []);

  return (
    <div className={s.container}>
      {users.map((el) => (
        <div key={el.id} className={s.userCard}>
          <p className={s.userField}>
            <strong>Имя:</strong> {el.username}
          </p>
          <p className={s.userField}>
            <strong>ID:</strong> {el.id}
          </p>
          <p className={s.userField}>
            <strong>Сектор:</strong> {el.sector}
          </p>
          <p className={s.userField}>
            <strong>Должность:</strong> {el.role}
          </p>
        </div>
      ))}
    </div>
  );
}
