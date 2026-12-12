 
function Tasks({ item, onDelete, onEdit, onComplete }) {
  return (
    <div className="task">
      <span className={item.completed ? "completed" : ""}>
        {item.text}
      </span>

      <div className="task-buttons">
        <button className="complete-btn" onClick={onComplete}>
          {item.completed ? "Undo" : "Complete"}
        </button>

        <button className="edit-btn" onClick={onEdit}>
          Edit
        </button>

        <button className="delete-btn" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default Tasks;
