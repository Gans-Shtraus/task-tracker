import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "../layout/Layout";
import SignIn from "../../pages/auth/signIn/SignIn";
import Main from "../../pages/main/Main";
import Home from "../../widgets/home/home";
import CreateTask from "../../pages/CreateTk/Create";
import UserApi, { type User } from "../../entities/user/UserApi";
import { useEffect, useState } from "react";
import AllTasks from "../../pages/allTasks/AllTasks";
import AllExecutors from "../../pages/allExecutors/AllExecutors";
import Mytasks from "../../pages/myTasks/Mytasks";

export default function Router() {
  const [user, setUser] = useState<User | null>(null);

  const currentUser = async () => {
    try {
      const response = await UserApi.refreshTokens();
      setUser(response.user);
    } catch (error) {
      console.error("Ошибка получения пользователя", error);
    }
  };

  useEffect(() => {
    currentUser();
  }, []);
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/signIn" element={<SignIn />} />
          <Route path="/" element={<Layout user={user} />}>
            <Route path="/home" element={<Home />} />
            <Route path="/allexecutors" element={<AllExecutors />} />
            <Route path="/alltasks" element={<AllTasks />} />
            <Route path="/mytasks" element={<Mytasks user={user} />} />
            <Route path="/create" element={<CreateTask />} />
            <Route />
            <Route />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
