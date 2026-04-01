import { useState, useEffect } from "react";
import ItemCard from "./ItemCard";
import { getAllItems } from "../api";

function ReadTab() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    try {
      const data = await getAllItems();
      setItems(data);
    } catch (err) {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="tab-content">
      <h2>All Items</h2>
      {items.length === 0 ? (
        <p className="empty">No items found. Create one first.</p>
      ) : (
        <div className="card-list">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ReadTab;
