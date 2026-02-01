import React, { useState } from "react";

function ConditionalErrorDisplay() {
  const [input, setInput] = useState("");
  const [hasError, setHasError] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    // Check if empty
    if (input.trim() === "") {
      setHasError(true);
      return;
    }

    // Valid submission logic
    setHasError(false);
    alert("Input accepted!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          setHasError(false);
        }}
      />
      <button type="submit">Submit</button>

      {hasError && <p style={{ color: "red" }}>**Field is required.**</p>}
    </form>
  );
}

export default ConditionalErrorDisplay;
