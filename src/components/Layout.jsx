import { NavLink, Outlet } from "react-router-dom";

/** 모든 페이지의 공통 틀(메뉴 + 본문). Outlet 자리에 각 페이지가 들어간다. */
export default function Layout() {
  return (
    <>
      <nav>
        <NavLink to="/" end>
          홈
        </NavLink>
        <NavLink to="/items">아이템</NavLink>
        <NavLink to="/items/new">새 아이템</NavLink>
      </nav>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
