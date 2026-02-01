import React from "react";

const MiniWeatherCard = ({ city, temp, condition, icon }) => {
  return (
    <div style={cardStyle}>
      <h3 style={cityStyle}>{city}</h3>
      <div style={tempContainerStyle}>
        <img src={`/icons/${icon}.png`} alt={condition} style={iconStyle} />
        <span style={tempStyle}>{temp}°C</span>
      </div>
      <p style={conditionStyle}>{condition}</p>
    </div>
  );
};
const cardStyle = {
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  maxWidth: "200px",
  textAlign: "center",
  backgroundColor: "#fff",
  border: "1px solid #eee",
};

const cityStyle = { fontSize: "1.2rem", margin: "0 0 10px 0" };
const tempContainerStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
const iconStyle = { width: "40px", height: "40px", marginRight: "10px" };
const tempStyle = { fontSize: "2.5rem", fontWeight: "bold" };
const conditionStyle = { margin: "10px 0 0 0", color: "#666" };

export default MiniWeatherCard;
