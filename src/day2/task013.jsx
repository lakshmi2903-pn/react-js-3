import React, { useState } from "react";

function AgeCounter() {
  const [age, setAge] = useState(25); // Initialize age

  const incrementAge = () => {
    // Update the state using the setter function
    setAge(age + 1);
  };

  return (
    <div
      style={{ padding: "20px", fontFamily: "sans-serif", textAlign: "center" }}
    >
      <h2>User Profile</h2>
      <p style={{ fontSize: "1.5rem" }}>
        Current Age: <strong>{age}</strong>
      </p>

      <button
        onClick={incrementAge}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Get Older (Increment Age)
      </button>
    </div>
  );
}

export default AgeCounter;
