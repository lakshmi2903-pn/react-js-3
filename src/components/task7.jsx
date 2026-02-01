import React, { useState } from "react";

const CountRes = () => {
  const [count, setCount] = useState(0);

  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div>
      <p>Current Count: {count}</p>

      {/* Decrement Button */}
      <button onClick={handleDecrement} style={{ marginRight: "10px" }}>
        Decrement
      </button>

      {/* Increment Button */}
      <button
        onClick={() => setCount(count + 1)}
        style={{ marginRight: "10px" }}
      >
        Increment
      </button>

      {/* Reset Button */}
      <button onClick={handleReset}>Reset</button>
    </div>
  );
};

export default CountRes;
