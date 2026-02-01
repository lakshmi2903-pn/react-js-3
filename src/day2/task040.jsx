import React, { useState } from "react";

const Dropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("Select an option");
  const options = ["Profile", "Settings", "Billing", "Logout"];
  const handleSelect = (option) => {
    setSelected(option); 
    setIsOpen(false); 
  };
  return (
    <div style={{ position: "relative", width: "200px" }}>
      <button onClick={() => setIsOpen(!isOpen)} style={buttonStyle}>
        {selected} {isOpen ? "▲" : "▼"}
      </button>

      {isOpen && (
        <ul style={menuStyle}>
          {options.map((option) => (
            <li
              key={option}
              onClick={() => handleSelect(option)}
              style={itemStyle}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const buttonStyle = { width: "100%", padding: "10px", cursor: "pointer" };
const menuStyle = {
  position: "absolute",
  top: "100%",
  left: 0,
  width: "100%",
  background: "white",
  border: "1px solid #ccc",
  listStyle: "none",
  padding: 0,
};
const itemStyle = {
  padding: "10px",
  cursor: "pointer",
  borderBottom: "1px solid #eee",
};

export default Dropdown;
