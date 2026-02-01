import { useState } from "react";

export default function MyForm() {
  const [text, setText] = useState("");
  const handleUppercase = () => {
    setText(text.toUpperCase());
  };

  return (
    <div style={{ padding: "20px" }}>
      <label htmlFor="nameInput">Enter your name: </label>
      <input
        id="nameInput"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="type here..."
      />

      {/* Button to trigger conversion */}
      <button onClick={handleUppercase} style={{ marginLeft: "10px" }}>
        Convert to Uppercase
      </button>

      <div style={{ marginTop: "20px" }}>
        <strong>Display:</strong> {text}
      </div>
    </div>
  );
}
