import { Outlet } from "react-router";
import Navbar from "../../widgets/Navbar/Navbar";
import type { User } from "../../entities/user/UserApi";

export default function Layout({ user }: { user: User | null }) {
  return (
    <>
      <Navbar user={user} />
      <Outlet />
    </>
  );
}
