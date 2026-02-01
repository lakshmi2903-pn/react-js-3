import React, { useState } from "react";

function FullTodoApp() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const addTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInputValue("");
  };
  const toggleComplete = (id) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(updatedTodos);
  };
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Full To-Do List App</h2>
      <form onSubmit={addTodo} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new task..."
          style={{ padding: "10px", width: "250px" }}
        />
        <button type="submit" style={{ padding: "10px", marginLeft: "10px" }}>
          Add
        </button>
      </form>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 0",
              textDecoration: todo.completed ? "line-through" : "none",
              color: todo.completed ? "#888" : "#000",
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleComplete(todo.id)}
              style={{ marginRight: "10px", cursor: "pointer" }}
            />
            {todo.text}
          </li>
        ))}
      </ul>
      <p style={{ marginTop: "20px" }}>
        Pending tasks: **{todos.filter((t) => !t.completed).length}**
      </p>
    </div>
  );
}
export default FullTodoApp;
