
import { useState } from "react";
import Card from "./Card";
import Welcome from "./welcome";
import Tasklist from "./Tasklist";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  function addTask() {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex].text = task;
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      setTasks([...tasks, { text: task, completed: false }]);
    }

    setTask("");
  }

  function deleteTask(index) {
    setTasks(tasks.filter((_, i) => i !== index));

    if (editIndex === index) {
      setEditIndex(null);
      setTask("");
    } else if (editIndex !== null && editIndex > index) {
      setEditIndex(editIndex - 1);
    }
  }

  function editTask(index) {
    setTask(tasks[index].text);
    setEditIndex(index);
  }

  function completeTask(index) {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  }

  return (
    <Card>
      <Welcome />

      <Tasklist
        task={task}
        setTask={setTask}
        addTask={addTask}
        tasks={tasks}
        deleteTask={deleteTask}
        editTask={editTask}
        completeTask={completeTask}
        editIndex={editIndex}
      />
    </Card>
  );
}

export default App;
