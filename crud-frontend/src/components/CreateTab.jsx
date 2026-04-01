import { useState } from "react";
import ItemForm from "./ItemForm";
import { createItem } from "../api";

function CreateTab() {
  const [message, setMessage] = useState("");

  async function handleCreate(data) {
    try {
      await createItem(data);
      setMessage("Item created successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="tab-content">
      <h2>Create New Item</h2>
      {message && <p className="success-msg">{message}</p>}
      <ItemForm onSubmit={handleCreate} buttonText="Create Item" />
    </div>
  );
}

export default CreateTab;
