import React, { useState } from "react";

function VisibilityToggle() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>{isLoggedIn ? "Welcome back, Member!" : "Please Sign In"}</h1>

      {isLoggedIn && <p>✅ You have access to the secret dashboard.</p>}

      <button
        onClick={() => setIsLoggedIn(!isLoggedIn)}
        style={{ padding: "10px 20px", cursor: "pointer" }}
      >
        {isLoggedIn ? "Log Out" : "Log In"}
      </button>
    </div>
  );
}

export default VisibilityToggle;
