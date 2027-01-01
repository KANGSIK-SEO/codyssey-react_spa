import ItemCard from "./ItemCard.jsx";

/** 아이템 배열을 카드 목록으로 보여 준다. */
export default function ItemList({ items }) {
  return items.map((item) => <ItemCard key={item.id} item={item} />);
}
