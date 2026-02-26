import { useState } from "react";

function TodoItem({ todo, onDelete, onToggle, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    onUpdate(todo._id, editText);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  return (
    <div style={{ margin: "10px" }}>
      {isEditing ? (
        <>
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </>
      ) : (
        <>
          <span
            onClick={() => onToggle(todo._id)}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              marginRight: "10px",
              cursor: "pointer",
            }}
          >
            {todo.text}
          </span>

          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={() => onDelete(todo._id)}>Delete</button>
        </>
      )}
    </div>
  );
}

export default TodoItem;