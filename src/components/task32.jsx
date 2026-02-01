import React, { useState } from "react";

function TodoApp() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Finish report", completed: false },
    { id: 2, text: "Buy groceries", completed: true },
  ]);

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  return (
    <ul>
      {tasks.map((task) => (
        <li
          key={task.id}
          onClick={() => toggleComplete(task.id)}
          style={{
            textDecoration: task.completed ? "line-through" : "none",
            cursor: "pointer",
            color: task.completed ? "gray" : "black",
          }}
        >
          {task.text}
        </li>
      ))}
    </ul>
  );
}
export default TodoApp;
