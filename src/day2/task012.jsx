import React, { useState } from "react";

function CheckboxWarning() {
  const [isChecked, setIsChecked] = useState(false);

  const handleCheckboxChange = (event) => {
    setIsChecked(event.target.checked);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <label>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={handleCheckboxChange}
        />
        I understand the risks
      </label>

      {isChecked && (
        <div style={warningStyle}>
          <strong>⚠️ Warning:</strong> Performing this action cannot be undone.
          Proceed with caution.
        </div>
      )}
    </div>
  );
}

const warningStyle = {
  marginTop: "15px",
  padding: "10px",
  backgroundColor: "#fff3cd",
  border: "1px solid #ffeeba",
  color: "#856404",
  borderRadius: "5px",
};

export default CheckboxWarning;
