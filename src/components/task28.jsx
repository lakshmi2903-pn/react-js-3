import React, { useState } from "react";

function SimpleValidationForm() {
  const [inputVal, setInputVal] = useState("");
  const [isValid, setIsValid] = useState(true);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (inputVal.trim() === "") {
      setIsValid(false);
      return;
    }

    setIsValid(true);
    alert("Form Submitted with valid input!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Validate Input</h2>
      <input
        type="text"
        value={inputVal}
        onChange={(e) => setInputVal(e.target.value)}
        style={{ borderColor: isValid ? "green" : "red" }}
      />
      <button type="submit">Submit</button>

      {/* Show error message only if invalid */}
      {!isValid && <p style={{ color: "red" }}>**Field cannot be empty.**</p>}
    </form>
  );
}

export default SimpleValidationForm;
