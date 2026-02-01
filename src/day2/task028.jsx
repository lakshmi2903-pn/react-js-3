import React, { useState } from "react";
function DynamicDropdown() {
  const options = ["Option 1", "Option 2", "Option 3", "Option 4"];
  const [selectedValue, setSelectedValue] = useState(options[0]); 

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };

  const selectStyle = {
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "5px",
    marginRight: "20px",
  };
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Select an Option</h2>

      <select value={selectedValue} onChange={handleChange} style={selectStyle}>
         {options.map((option, index) => (
          <option key={index} value={option}>
            {option}
          </option>
        ))}
      </select>

      <p style={{ marginTop: "20px" }}>
        You selected: <strong>{selectedValue}</strong>
      </p>
    </div>
  );
}
export default DynamicDropdown;
