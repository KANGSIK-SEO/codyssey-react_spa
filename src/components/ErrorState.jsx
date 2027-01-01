/** 요청 실패 안내. onRetry를 주면 다시 시도 버튼이 생긴다. */
export default function ErrorState({ error, onRetry }) {
  return (
    <div className="card">
      <p className="err">요청에 실패했습니다. 다시 시도하세요.</p>
      {error && (
        <p className="muted" style={{ fontSize: "0.85em" }}>
          {String(error)}
        </p>
      )}
      {onRetry && (
        <button className="btn" onClick={onRetry}>
          다시 시도
        </button>
      )}
    </div>
  );
}
