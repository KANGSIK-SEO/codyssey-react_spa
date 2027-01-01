import { useItems } from "../hooks/useItems.js";
import ItemList from "../components/ItemList.jsx";
import Loading from "../components/Loading.jsx";
import ErrorState from "../components/ErrorState.jsx";
import EmptyState from "../components/EmptyState.jsx";

/** 목록 페이지 (/items). 로딩·오류·빈 상태를 먼저 처리한다. */
export default function ItemListPage() {
  const { data, loading, error, refetch } = useItems();
  if (loading) return <Loading />;
  if (error) return <ErrorState error={error} onRetry={refetch} />;
  if (data.length === 0) return <EmptyState />;
  return (
    <>
      <h2>아이템</h2>
      <ItemList items={data} />
    </>
  );
}
