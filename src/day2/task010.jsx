import React, { useState } from "react";
function ClickCounter() {
  const [clicks, setClicks] = useState(0);
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "sans-serif",
      }}
    >
      <h2>Button Clicker</h2>
      <p style={{ fontSize: "1.5rem" }}>
        Total Clicks: <strong>{clicks}</strong>
      </p>

      <button onClick={() => setClicks(clicks + 1)} style={buttonStyle}>
        Click Me!
      </button>

      {clicks > 0 && (
        <button
          onClick={() => setClicks(0)}
          style={{ ...buttonStyle, backgroundColor: "#6c757d" }}
        >
          Reset
        </button>
      )}
    </div>
  );
}
const buttonStyle = {
  padding: "12px 24px",
  fontSize: "1rem",
  cursor: "pointer",
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "8px",
  margin: "10px",
};
export default ClickCounter;
