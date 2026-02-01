import React, { useState } from "react";

const VisibilityToggleButton = () => {
  const [isVisible, setIsVisible] = useState(true);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <button onClick={toggleVisibility}>
        {/* Change button text based on current state */}
        {isVisible ? "Hide Text" : "Show Text"}
      </button>

      {/* Conditionally render the text based on the state */}
      {isVisible && (
        <p style={{ marginTop: "10px" }}>
          This is the text that is being toggled!
        </p>
      )}
    </div>
  );
};

export default VisibilityToggleButton;
