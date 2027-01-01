import { Link } from "react-router-dom";

/** 첫 페이지 (/). */
export default function HomePage() {
  return (
    <div>
      <h1>Codyssey React SPA</h1>
      <p>React + React Router + Supabase로 만든 단일 도메인 CRUD 데모.</p>
      <p>
        <Link className="btn" to="/items">
          아이템 목록
        </Link>{" "}
        <Link className="btn primary" to="/items/new">
          새 아이템
        </Link>
      </p>
    </div>
  );
}
