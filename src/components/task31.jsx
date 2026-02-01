import React, { useState } from "react";

function TodoList1() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React 19" },
    { id: 2, text: "Build a 2026 Todo App" },
    { id: 3, text: "Deploy to Vercel" },
  ]);

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div>
      <h1>My To-Do List</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList1;
