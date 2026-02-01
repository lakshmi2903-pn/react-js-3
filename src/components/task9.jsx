import React, { useState } from "react";

const ColorToggleButton = () => {
  const [isActive, setIsActive] = useState(false);

  const activeColor = "white";
  const defaultColor = "black";
  const activeBg = "black";
  const defaultBg = "white";

  const handleClick = () => {
    setIsActive(!isActive);
  };

  return (
    <button
      onClick={handleClick}
      style={{
        color: isActive ? activeColor : defaultColor,
        backgroundColor: isActive ? activeBg : defaultBg,
        padding: "10px 20px",
        border: "1px solid black",
        cursor: "pointer",
      }}
    >
      {isActive ? "Active Button" : "Inactive Button"}
    </button>
  );
};

export default ColorToggleButton;
