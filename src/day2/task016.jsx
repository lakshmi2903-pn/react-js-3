import React, { useState } from "react";
var s = $RefreshSig$();
import lotusImage from "../assets/lotus.png";

function ConditionalImageDisplay() {
  const [showImage, setShowImage] = useState(false);

  const toggleImage = () => {
    setShowImage(!showImage);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <button
        onClick={toggleImage}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
          marginBottom: "15px",
        }}
      >
        {showImage ? "Hide Image" : "Show Image"}
      </button>

      {showImage && (
        <img
          src={lotusImage}
          alt="A random placeholder image"
          style={{
            maxWidth: "100%",
            borderRadius: "8px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
          }}
        />
      )}

      {!showImage && <p>Click the button above to reveal the image.</p>}
    </div>
  );
}
export default ConditionalImageDisplay;
