import ItemCard from "./ItemCard.jsx";

export default function ItemList({ items }) {
  return items.map((item) => <ItemCard key={item.id} item={item} />);
}
