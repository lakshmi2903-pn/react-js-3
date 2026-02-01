import { useState } from "react";

export default function LoginForm() {
  const [submittedData, setSubmittedData] = useState(null);

  // React 19 action function automatically receives formData
  const handleLogin = async (formData) => {
    const data = {
      user: formData.get("username"),
      pass: formData.get("password"),
    };

    // Update state to display the values below
    setSubmittedData(data);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h2>Login Form</h2>
      <form action={handleLogin}>
        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="username">Username: </label>
          <input name="username" id="username" type="text" required />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="password">Password: </label>
          <input name="password" id="password" type="password" required />
        </div>

        <button type="submit">Submit</button>
      </form>

      {/* Display values after submission */}
      {submittedData && (
        <div
          style={{
            marginTop: "20px",
            padding: "10px",
            border: "1px solid #ccc",
          }}
        >
          <h3>Submitted Data:</h3>
          <p>
            <strong>Username:</strong> {submittedData.user}
          </p>
          <p>
            <strong>Password:</strong> {submittedData.pass}
          </p>
        </div>
      )}
    </div>
  );
}
