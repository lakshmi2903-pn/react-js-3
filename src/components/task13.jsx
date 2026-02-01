import { useState } from "react";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page reload
    console.log("Login Attempt:", { username, password });
    alert(`Logging in as: ${username}`);
  };

  return (
    <div
      style={{ maxWidth: "300px", margin: "40px auto", fontFamily: "Arial" }}
    >
      <h2>Login</h2>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "15px" }}
      >
        {/* Username Field */}
        <div>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
            required
          />
        </div>

        {/* Password Field with Visibility Toggle */}
        <div>
          <label htmlFor="password">Password</label>
          <div style={{ display: "flex", gap: "5px" }}>
            <input
              id="password"
              type={isPasswordVisible ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ flex: 1, padding: "8px" }}
              required
            />
            <button
              type="button"
              onClick={() => setIsPasswordVisible(!isPasswordVisible)}
            >
              {isPasswordVisible ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button type="submit" style={{ padding: "10px", cursor: "pointer" }}>
          Login
        </button>
      </form>

      {/* Live Preview (for demonstration) */}
      <div style={{ marginTop: "20px", fontSize: "0.8rem", color: "#666" }}>
        <p>
          <strong>Username entered:</strong> {username}
        </p>
        <p>
          <strong>Password masked:</strong> {"*".repeat(password.length)}
        </p>
      </div>
    </div>
  );
}
