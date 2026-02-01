import React, { useState, useEffect } from "react";
function ThemeToggleApp() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("appTheme") || "light";
  });
  useEffect(() => {
    localStorage.setItem("appTheme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };
  const appStyle = {
    padding: "40px",
    minHeight: "20vh",
    backgroundColor: theme === "light" ? "#fff" : "#1a1a1a",
    color: theme === "light" ? "#000" : "#fff",
    transition: "background-color 0.3s ease, color 0.3s ease",
    fontFamily: "sans-serif",
  };
  const buttonStyle = {
    padding: "10px 20px",
    cursor: "pointer",
    fontSize: "1rem",
    backgroundColor: theme === "light" ? "#333" : "#eee",
    color: theme === "light" ? "#fff" : "#000",
    border: "none",
    borderRadius: "5px",
  };
  return (
    <div style={appStyle}>
      <h1>Theme Toggler</h1>
      <p>Current Theme: **{theme.toUpperCase()}**</p>
      <button onClick={toggleTheme} style={buttonStyle}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode 🌙☀️
      </button>
      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          border: `1px solid ${theme === "light" ? "#ccc" : "#444"}`,
        }}
      >
        This content area changes color dynamically with the theme.
      </div>
    </div>
  );
}
export default ThemeToggleApp;
