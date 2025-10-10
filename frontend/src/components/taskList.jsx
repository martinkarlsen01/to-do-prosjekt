import React from "react";

const TaskList = ({ tasks, onDelete }) => {
  return (
    <div>
      <h2>Mine oppgaver</h2>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <strong>{task.title}</strong> - {task.description}
            <button onClick={() => onDelete(task.id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;