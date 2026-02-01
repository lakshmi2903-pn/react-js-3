import React, { useState } from "react";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleAddTodo = (e) => {
    e.preventDefault(); 

    if (inputValue.trim() === "") return;

    const newTodo = {
      id: Date.now(), 
      text: inputValue.trim(),
    };

    setTodos([...todos, newTodo]);
    setInputValue(""); 
  };

  const handleDeleteTodo = (id) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>My To-Do List</h2>

      <form onSubmit={handleAddTodo} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new task..."
          style={{ padding: "10px", fontSize: "1rem", width: "250px" }}
        />
        <button
          type="submit"
          style={{ padding: "10px", marginLeft: "10px", cursor: "pointer" }}
        >
          Add Task
        </button>
      </form>

      <ul style={{ listStyleType: "none", padding: 0 }}>
        {/* 3. Map through the array to display each todo */}
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px",
              borderBottom: "1px solid #eee",
            }}
          >
            {todo.text}
            <button
              onClick={() => handleDeleteTodo(todo.id)}
              style={{
                color: "red",
                border: "none",
                background: "none",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      {todos.length === 0 && (
        <p style={{ marginTop: "20px" }}>No tasks outstanding!</p>
      )}
    </div>
  );
}

export default TodoList;
