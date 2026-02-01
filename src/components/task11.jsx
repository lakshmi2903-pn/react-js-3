import React, { useState } from "react";

function Input() {
  const [inputText, setInputText] = useState("");
  const handleChange = (event) => {
    setInputText(event.target.value);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <label htmlFor="textInput">Enter Text: </label>

      <input
        id="textInput"
        type="text"
        value={inputText}
        onChange={handleChange}
        placeholder="Type something..."
      />

      <div style={{ marginTop: "20px", color: "blue" }}>
        <strong>Output:</strong> {inputText}
      </div>
    </div>
  );
}

export default Input;
