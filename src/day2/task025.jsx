import React, { useState } from "react";
function CharacterCounterAlt() {
  const MAX_LIMIT = 150;
  const [count, setCount] = useState(0);
  const handleChange = (event) => {
    setCount(event.target.value.length);
  };
  const inputStyle = { width: "100%", padding: "10px", fontSize: "1rem" };
  const counterStyle = { marginTop: "10px", textAlign: "right" };
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Character Counter</h2>

      <textarea
       onChange={handleChange}
        placeholder="Type here to count characters..."
        maxLength={MAX_LIMIT}
        rows={4}
        style={inputStyle}
      />
      <div style={counterStyle}>
        <span
          style={{
           color: count >= MAX_LIMIT ? "red" : "inherit",
          }}
        >
          {count}
        </span>
        / {MAX_LIMIT} Characters
      </div>
    </div>
  );
}
export default CharacterCounterAlt;
