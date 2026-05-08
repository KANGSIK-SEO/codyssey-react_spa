import { Link } from "react-router-dom";

export default function ItemCard({ item }) {
  return (
    <article className="card">
      <h3 style={{ margin: "0 0 0.4em" }}>
        <Link to={`/items/${item.id}`}>{item.title}</Link>
      </h3>
      {item.body && <p className="muted">{item.body.slice(0, 100)}{item.body.length > 100 ? "..." : ""}</p>}
    </article>
  );
}
