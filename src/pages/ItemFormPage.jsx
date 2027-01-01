import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import ItemForm from "../components/ItemForm.jsx";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";
import { itemsApi, useItemDetail } from "../hooks/useItems.js";

/** 등록(mode="create")과 수정(mode="edit")을 함께 맡는 페이지. 저장하면 상세로 이동한다. */
export default function ItemFormPage({ mode }) {
  const { id } = useParams();
  const nav = useNavigate();
  const { data, loading, error } = useItemDetail(mode === "edit" ? id : null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  if (mode === "edit" && loading) return <Loading />;
  if (mode === "edit" && error) return <ErrorState error={error} />;
  if (mode === "edit" && !data) return <p>해당 데이터를 찾을 수 없습니다.</p>;

  const onSubmit = async (values) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      if (mode === "create") {
        const created = await itemsApi.create(values);
        nav(`/items/${created.id}`);
      } else {
        await itemsApi.update(id, values);
        nav(`/items/${id}`);
      }
    } catch (e) {
      setSubmitError(e.message);
      setSubmitting(false);
    }
  };

  return (
    <>
      <h2>{mode === "create" ? "새 아이템" : "수정"}</h2>
      <ItemForm initial={data} onSubmit={onSubmit} submitting={submitting} />
      {submitError && <p className="err">{submitError}</p>}
    </>
  );
}
