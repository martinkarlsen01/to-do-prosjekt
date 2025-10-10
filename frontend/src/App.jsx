import React, { useEffect, useState } from "react";
import { getTasks, addTask, deleteTask } from "./api";
import TaskList from "./components/taskList";
import TaskForm from "./components/taskForm";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    const data = await getTasks();
    setTasks(data);
  }

  async function handleAdd(title, description) {
    await addTask(title, description);
    loadTasks();
  }

  async function handleDelete(id) {
    await deleteTask(id);
    loadTasks();
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>📝 To-do App</h1>
      <TaskForm onAdd={handleAdd} />
      <TaskList tasks={tasks} onDelete={handleDelete} />
    </div>
  );
}

export default App;
