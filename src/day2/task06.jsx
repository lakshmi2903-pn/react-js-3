import React, { useState } from "react";

function TextInput() {
  const [text, setText] = useState("");

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={handleChange}
        style={inputStyle}
      />
      <div style={{ marginTop: "15px" }}>
        <strong>Current Output:</strong>
        <p style={{ color: "#007bff", fontSize: "1.2rem" }}>
          {text || "Start typing to see magic..."}
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  width: "300px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  fontSize: "1rem",
};

export default TextInput;
