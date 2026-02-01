import React, { useState } from "react";

function TodoList() {
  // State 1: Manages the list of all todos
  const [todos, setTodos] = useState([]);
  // State 2: Manages the value of the single input field
  const [inputValue, setInputValue] = useState("");

  // Handler for the input field changes
  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  // Handler for form submission (adding a new todo)
  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent default browser page refresh

    const trimmedInput = inputValue.trim();

    if (trimmedInput === "") {
      return; // Don't add empty todos
    }

    // Create a new todo object
    const newTodo = {
      id: Date.now(), // Unique ID for key prop
      text: trimmedInput,
      completed: false,
    };

    // Add the new todo to the existing list immutably
    setTodos((prevTodos) => [...prevTodos, newTodo]);

    // Clear the input field after submission
    setInputValue("");
  };

  return (
    <div
      className="todo-container"
      style={{
        fontFamily: "sans-serif",
        maxWidth: "400px",
        margin: "20px auto",
      }}
    >
      <h1>Simple To-Do List</h1>

      {/* Form to add new todos (Controlled Component) */}
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "5px" }}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={inputValue} // Value is tied to state
          onChange={handleInputChange} // State updates on change
          style={{ flexGrow: 1, padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 12px" }}>
          Add
        </button>
      </form>

      {/* List of existing todos */}
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo.id} // Unique key required for lists
            style={{
              padding: "10px",
              borderBottom: "1px solid #eee",
              backgroundColor: "#f9f9f9",
              marginTop: "5px",
            }}
          >
            {todo.text}
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p style={{ textAlign: "center", color: "#888" }}>No tasks yet!</p>
      )}
    </div>
  );
}

export default TodoList;
