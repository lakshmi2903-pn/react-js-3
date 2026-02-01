import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>Counter App</h1>
      <h2 style={{ fontSize: "3rem" }}>{count}</h2>

      <button onClick={decrement} style={btnStyle}>
        Decrement
      </button>
      <button onClick={increment} style={btnStyle}>
        Increment
      </button>
      <button
        onClick={reset}
        style={{ ...btnStyle, backgroundColor: "#f44336" }}
      >
        Reset
      </button>
    </div>
  );
}

const btnStyle = {
  padding: "10px 20px",
  margin: "5px",
  fontSize: "1rem",
  cursor: "pointer",
  borderRadius: "5px",
  border: "none",
  backgroundColor: "#4CAF50",
  color: "white",
};

export default Counter;
