import { useState, useEffect } from "react";
import ItemCard from "./ItemCard";
import { getAllItems, deleteItem } from "../api";

function DeleteTab() {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("");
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

  async function handleDelete(id) {
    try {
      await deleteItem(id);
      setMessage("Item deleted successfully!");
      fetchItems();
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setMessage(err.message);
    }
  }

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="tab-content">
      <h2>Delete Items</h2>
      {message && <p className="success-msg">{message}</p>}
      {items.length === 0 ? (
        <p className="empty">No items to delete.</p>
      ) : (
        <div className="card-list">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}

export default DeleteTab;
