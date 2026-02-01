import React from "react";

function CalculatorUI() {
  const containerStyle = {
    width: "300px",
    margin: "50px auto",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#f9f9f9",
  };

  const displayStyle = {
    backgroundColor: "#222",
    color: "#fff",
    padding: "20px",
    fontSize: "2rem",
    textAlign: "right",
    borderTopLeftRadius: "10px",
    borderTopRightRadius: "10px",
  };

  const buttonsContainerStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "1px", // Small gap between buttons
  };

  const buttonStyle = {
    padding: "20px",
    fontSize: "1.2rem",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#e0e0e0",
    transition: "background-color 0.2s",
  };

  // Helper function for button rendering
  const Button = ({ label, onClick, className = "" }) => (
    <button style={buttonStyle} onClick={onClick} className={className}>
      {label}
    </button>
  );

  return (
    <div style={containerStyle}>
      <div style={displayStyle}>0</div> {/* Placeholder for current value */}
      <div style={buttonsContainerStyle}>
        <Button label="AC" />
        <Button label="+/-" />
        <Button label="%" />
        <Button label="÷" />
        <Button label="7" />
        <Button label="8" />
        <Button label="9" />
        <Button label="×" />
        <Button label="4" />
        <Button label="5" />
        <Button label="6" />
        <Button label="-" />
        <Button label="1" />
        <Button label="2" />
        <Button label="3" />
        <Button label="+" />
        <Button label="0" />
        <Button label="." />
        <Button label="=" />
      </div>
    </div>
  );
}

export default CalculatorUI;
