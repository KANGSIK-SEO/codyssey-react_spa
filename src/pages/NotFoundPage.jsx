import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div>
      <h1>404</h1>
      <p>존재하지 않는 페이지입니다.</p>
      <Link className="btn" to="/">홈으로</Link>
    </div>
  );
}
