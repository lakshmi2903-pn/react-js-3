import React, { useState } from "react";

function ColorSwitcher() {
  const [bgColor, setBgColor] = useState("#ffffff");
  return (
    <div
      style={{
        backgroundColor: bgColor,
        height: "20vh",
        transition: "background-color 0.5s ease",
        textAlign: "center",
        paddingTop: "50px",
      }}
    >
      <h1>Select a Background Color</h1>

      <button onClick={() => setBgColor("red")} style={btnStyle}>
        Red
      </button>
      <button onClick={() => setBgColor("green")} style={btnStyle}>
        Green
      </button>
      <button onClick={() => setBgColor("blue")} style={btnStyle}>
        Blue
      </button>
      <button onClick={() => setBgColor("#ffffff")} style={btnStyle}>
        Reset
      </button>
    </div>
  );
}
const btnStyle = {
  padding: "10px 20px",
  margin: "10px",
  fontSize: "1rem",
  cursor: "pointer",
  borderRadius: "8px",
  border: "1px solid #333",
};
export default ColorSwitcher;
