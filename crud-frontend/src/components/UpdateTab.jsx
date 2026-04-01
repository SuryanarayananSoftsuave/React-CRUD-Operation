import { useState, useEffect } from "react";
import ItemCard from "./ItemCard";
import ItemForm from "./ItemForm";
import { getAllItems, updateItem } from "../api";

function UpdateTab() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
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

  async function handleUpdate(data) {
    try {
      await updateItem(editing.id, data);
      setMessage("Item updated successfully!");
      setEditing(null);
      fetchItems();
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setMessage(err.message);
    }
  }

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="tab-content">
      <h2>Update Items</h2>
      {message && <p className="success-msg">{message}</p>}

      {editing ? (
        <div>
          <button className="btn-back" onClick={() => setEditing(null)}>
            ← Back to list
          </button>
          <ItemForm
            onSubmit={handleUpdate}
            initialData={{
              name: editing.name,
              email: editing.email,
              phone: editing.phone,
              age: String(editing.age),
              gender: editing.gender,
              skills: editing.skills,
              bio: editing.bio,
              is_active: editing.is_active,
            }}
            buttonText="Update Item"
          />
        </div>
      ) : items.length === 0 ? (
        <p className="empty">No items to update.</p>
      ) : (
        <div className="card-list">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} onEdit={setEditing} />
          ))}
        </div>
      )}
    </div>
  );
}

export default UpdateTab;
