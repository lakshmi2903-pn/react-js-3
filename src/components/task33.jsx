import React, { useState, useMemo } from "react";

const TodoApp = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: "Buy groceries", completed: false },
    { id: 2, text: "Attend 2026 Tech Summit", completed: true },
  ]);
  const [filter, setFilter] = useState("All"); // 'All', 'Pending', 'Completed'

  const visibleTodos = useMemo(() => {
    switch (filter) {
      case "Pending":
        return todos.filter((t) => !t.completed);
      case "Completed":
        return todos.filter((t) => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  return (
    <div>
      {/* 2. Filter Controls */}
      <div className="filters">
        {["All", "Pending", "Completed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={filter === f ? "active" : ""}
          >
            {f}
          </button>
        ))}
      </div>
      {/* 3. Render Filtered List */}
      <ul>
        {visibleTodos.map((todo) => (
          <li key={todo.id} className={todo.completed ? "completed" : ""}>
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default TodoApp;
