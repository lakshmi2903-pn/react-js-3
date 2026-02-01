import React, { useState } from "react";
const CountDec = () => {
  const [count, setCount] = useState(0);
  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };
  return (
    <div>
      <p>Current Count:{count}</p>

      {/* Decrement Button */}
      <button onClick={handleDecrement} style={{ marginRight: "10px" }}>
        Decrement
      </button>
      {/* Increment Button */}
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};
export default CountDec;
