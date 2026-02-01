import React, { useState } from "react";

function ToggleButton() {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn(!isOn); 
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <button
        onClick={handleToggle}
        style={{
          padding: "10px 30px",
          fontSize: "1.2rem",
          cursor: "pointer",
          backgroundColor: isOn ? "#4CAF50" : "#f44336", 
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        {isOn ? "ON" : "OFF"}
      </button>
      <p>
        The switch is currently <strong>{isOn ? "active" : "inactive"}</strong>
      </p>
    </div>
  );
}

export default ToggleButton;
