/** 데이터를 기다리는 동안 보여 주는 안내. */
export default function Loading({ label = "로딩 중..." }) {
  return <div className="muted">⏳ {label}</div>;
}
