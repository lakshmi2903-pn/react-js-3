import React, { useState } from "react";

import lotusImg from "../assets/lotus.png";
import p1Img from "../assets/p1.jfif";
import p3Img from "../assets/p3.jfif";

const ImageGallery = () => {
  const images = [lotusImg, p1Img, p3Img];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1,
    );
  };

  return (
    <div style={{ textAlign: "center", maxWidth: "600px", margin: "auto" }}>
      <h2>
        Image Gallery ({currentIndex + 1} / {images.length})
      </h2>

      <div
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: "8px",
        }}
      >
        <img
          src={images[currentIndex]}
          alt={`Gallery item ${currentIndex + 1}`}
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>

      <div style={{ marginTop: "20px" }}>
        <button onClick={prevImage} style={buttonStyle}>
          Previous
        </button>
        <button onClick={nextImage} style={buttonStyle}>
          Next
        </button>
      </div>
    </div>
  );
};

const buttonStyle = {
  padding: "10px 20px",
  margin: "0 10px",
  cursor: "pointer",
  fontSize: "16px",
};

export default ImageGallery;
