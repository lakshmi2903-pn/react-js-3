import React, { useState, useEffect } from "react";

function DelayedContent() {
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("Data loaded successfully!");

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <div
      style={{ padding: "20px", textAlign: "center", fontFamily: "sans-serif" }}
    >
      {isLoading ? (
        <div style={{ fontSize: "1.5rem", color: "#555" }}>Loading...</div>
      ) : (
        <div style={{ fontSize: "1.2rem", color: "#007bff" }}>{message}</div>
      )}
    </div>
  );
}

export default DelayedContent;
