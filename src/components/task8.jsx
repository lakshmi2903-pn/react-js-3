import React from "react";

const SimpleDateTimeDisplay = () => {
  const now = new Date();

  const timeString = now.toLocaleTimeString();
  const dateString = now.toLocaleDateString();

  return (
    <div>
      <h3>Current Date: {dateString}</h3>
      <h3>Current Time: {timeString}</h3>
    </div>
  );
};

export default SimpleDateTimeDisplay;
