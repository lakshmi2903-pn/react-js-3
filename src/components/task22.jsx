import React from "react";
import "./task1.css";

function CssClassComponent() {
  return (
    <div className="card-container">
      <p className="highlight-text">
        This component is styled using an external CSS class!
      </p>
      <button>A Button</button>
    </div>
  );
}

export default CssClassComponent;
