import React, { useState, useRef, useEffect } from "react";

const RenderCounter = () => {
  const [count, setCount] = useState(0);
  const renderCount = useRef(0);

  renderCount.current += 1;

  return (
    <div
      style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}
    >
      <h2>Component State: {count}</h2>
      <p style={{ color: "red", fontWeight: "bold" }}>
        This component has rendered {renderCount.current} times.
      </p>

      <button onClick={() => setCount((prev) => prev + 1)}>
        Trigger Re-render
      </button>
    </div>
  );
};

export default RenderCounter;
