function ItemCard({ item, onDelete, onEdit }) {
  return (
    <div className="item-card">
      <div className="card-header">
        <h3>{item.name}</h3>
        <span className={item.is_active ? "badge active" : "badge inactive"}>
          {item.is_active ? "Active" : "Inactive"}
        </span>
      </div>
      <p><strong>Email:</strong> {item.email}</p>
      <p><strong>Phone:</strong> {item.phone}</p>
      <p><strong>Age:</strong> {item.age}</p>
      <p><strong>Gender:</strong> {item.gender}</p>
      <p><strong>Skills:</strong> {item.skills.join(", ") || "None"}</p>
      <p><strong>Bio:</strong> {item.bio || "N/A"}</p>
      <div className="card-actions">
        {onEdit && (
          <button className="btn-edit" onClick={() => onEdit(item)}>
            Edit
          </button>
        )}
        {onDelete && (
          <button className="btn-delete" onClick={() => onDelete(item.id)}>
            Delete
          </button>
        )}
      </div>
    </div>
  );
}

export default ItemCard;
