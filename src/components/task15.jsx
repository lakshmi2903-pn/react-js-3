import { useState } from "react";

export default function AuthStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState("");

  const handleAuth = (e) => {
    e.preventDefault();
    // Toggle login state
    setIsLoggedIn(!isLoggedIn);
    if (!isLoggedIn) setUser("John Doe"); // Mock user data
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Authentication System</h2>

      {isLoggedIn ? (
        <div
          style={{ color: "green", padding: "10px", border: "1px solid green" }}
        >
          <h3>Welcome back, {user}!</h3>
          <p>You have successfully accessed your dashboard.</p>
        </div>
      ) : (
        <div style={{ color: "red", padding: "10px", border: "1px solid red" }}>
          <h3>Please Log In</h3>
          <p>Access is restricted to authorized users only.</p>
        </div>
      )}

      <button onClick={handleAuth} style={{ marginTop: "15px" }}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>

      {isLoggedIn && (
        <p style={{ fontSize: "0.8rem", marginTop: "10px" }}>
          ✅ Your session is active.
        </p>
      )}
    </div>
  );
}
