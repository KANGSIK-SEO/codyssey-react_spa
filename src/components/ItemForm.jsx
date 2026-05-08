import { useState } from "react";

export default function ItemForm({ initial, onSubmit, submitting }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [body, setBody] = useState(initial?.body || "");
  const [errors, setErrors] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!title.trim()) errs.title = "제목은 필수입니다.";
    setErrors(errs);
    if (Object.keys(errs).length === 0) onSubmit({ title: title.trim(), body });
  };

  return (
    <form onSubmit={submit}>
      <label>제목</label>
      <input value={title} onChange={(e) => setTitle(e.target.value)} disabled={submitting} />
      {errors.title && <div className="err">{errors.title}</div>}

      <label>내용</label>
      <textarea rows={6} value={body} onChange={(e) => setBody(e.target.value)} disabled={submitting} />

      <div style={{ marginTop: "1em" }}>
        <button type="submit" className="btn primary" disabled={submitting}>
          {submitting ? "저장 중..." : "저장"}
        </button>
      </div>
    </form>
  );
}
