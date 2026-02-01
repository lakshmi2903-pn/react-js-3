import React from "react";

function InlineStyledComponent() {
  const containerStyles = {
    backgroundColor: "#f0f0f0",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    textAlign: "center",
    maxWidth: "400px",
    margin: "20px auto",
  };

  const textStyles = {
    color: "#007bff",
    fontSize: "18px",
    fontWeight: "bold",
  };

  return (
    <div style={containerStyles}>
      <p style={textStyles}>This text is styled inline!</p>
      <button
        style={{
          backgroundColor: "darkorange",
          color: "white",
          padding: "10px",
        }}
      >
        A Styled Button
      </button>
    </div>
  );
}

export default InlineStyledComponent;
