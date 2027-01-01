import { Link } from "react-router-dom";

const PREVIEW_LENGTH = 100; // 카드에 보여 줄 본문 글자 수

/** 목록에서 아이템 하나를 보여 주는 카드. 본문이 길면 앞부분만 보여 준다. */
export default function ItemCard({ item }) {
  return (
    <article className="card">
      <h3 style={{ margin: "0 0 0.4em" }}>
        <Link to={`/items/${item.id}`}>{item.title}</Link>
      </h3>
      {item.body && (
        <p className="muted">
          {item.body.slice(0, PREVIEW_LENGTH)}
          {item.body.length > PREVIEW_LENGTH ? "..." : ""}
        </p>
      )}
    </article>
  );
}
