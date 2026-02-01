// src/components/Card.jsx
import React from "react";

function Card({ title, description, color }) {
  return (
    <div
      style={{
        border: `1px solid ${color || "#ccc"}`,
        padding: "20px",
        margin: "10px",
        borderRadius: "8px",
        maxWidth: "300px",
      }}
    >
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default Card;
