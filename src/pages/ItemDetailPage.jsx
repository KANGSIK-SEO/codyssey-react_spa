import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { itemsApi, useItemDetail } from "../hooks/useItems.js";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";

/** 상세 페이지 (/items/:id). 확인을 받은 뒤 삭제할 수 있다. */
export default function ItemDetailPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const { data, loading, error } = useItemDetail(id);
  const [deleting, setDeleting] = useState(false);
  const [delError, setDelError] = useState(null);

  const remove = async () => {
    if (!confirm("정말 삭제하시겠습니까?")) return;
    setDeleting(true);
    setDelError(null);
    try {
      await itemsApi.remove(id);
      nav("/items");
    } catch (e) {
      setDelError(e.message);
      setDeleting(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorState error={error} />;
  if (!data)
    return (
      <p>
        해당 데이터를 찾을 수 없습니다. <Link to="/items">목록으로</Link>
      </p>
    );

  return (
    <article>
      <h1>{data.title}</h1>
      <p style={{ whiteSpace: "pre-wrap" }}>{data.body}</p>
      <p className="muted">created at {data.created_at}</p>
      <hr />
      <Link className="btn" to={`/items/${data.id}/edit`}>
        수정
      </Link>{" "}
      <button className="btn danger" onClick={remove} disabled={deleting}>
        {deleting ? "삭제 중..." : "삭제"}
      </button>{" "}
      <Link className="btn" to="/items">
        목록으로
      </Link>
      {delError && <p className="err">{delError}</p>}
    </article>
  );
}
