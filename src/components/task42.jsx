import React from "react";

// 3. Receive the function via props
function ChildComponent({ onUpdate }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px" }}>
      <p>I am the Child Component</p>
      {/* 4. Trigger the parent's update function on click */}
      <button onClick={() => onUpdate("Updated by Child!")}>
        Update Parent State
      </button>
    </div>
  );
}

export default ChildComponent;
