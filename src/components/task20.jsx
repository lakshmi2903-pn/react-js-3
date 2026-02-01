import React from "react";
// Corrected path: Go UP one level from 'components', then into 'assets'
import lotusImage from "../assets/lotus.png";

function ExternalImageDisplay() {
  const imageUrl = lotusImage;

  return (
    <div>
      <h2>External Image Display</h2>
      {/* The src attribute takes the variable containing the final path */}
      <img src={imageUrl} alt="A lotus flower" />
    </div>
  );
}
export default ExternalImageDisplay;
