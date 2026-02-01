import React, { useState, useEffect } from "react";

function TimeBasedGreeting() {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    let message = "";

    if (hour < 12) {
      message = "☀️ Good Morning!";
    } else if (hour >= 12 && hour < 18) {
      message = "🏙️ Good Afternoon!";
    } else {
      message = "🌙 Good Evening!";
    }

    setGreeting(message);
  }, []); // Empty dependency array ensures this runs once on load

  return (
    <div
      style={{ padding: "20px", textAlign: "center", fontFamily: "sans-serif" }}
    >
      <h2>{greeting}</h2>
      <p>The current time is {new Date().toLocaleTimeString()}.</p>
    </div>
  );
}

export default TimeBasedGreeting;
