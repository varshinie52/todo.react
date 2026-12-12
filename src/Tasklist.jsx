
import Tasks from "./Tasks";
import Dummy from "./Dummy";

function Tasklist({
  task,
  setTask,
  addTask,
  tasks,
  deleteTask,
  editTask,
  completeTask,
  editIndex
}) {
  return (
    <>
      <div className="input-box">
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      {tasks.length === 0 ? (
        <Dummy />
      ) : (
        tasks.map((item, index) => (
          <Tasks
            key={index}
            item={item}
            onDelete={() => deleteTask(index)}
            onEdit={() => editTask(index)}
            onComplete={() => completeTask(index)}
          />
        ))
      )}
    </>
  );
}

export default Tasklist;
