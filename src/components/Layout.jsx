import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <nav>
        <NavLink to="/" end>홈</NavLink>
        <NavLink to="/items">아이템</NavLink>
        <NavLink to="/items/new">새 아이템</NavLink>
      </nav>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
