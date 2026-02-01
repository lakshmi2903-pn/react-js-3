import React, { useState } from "react";

function UserRegistrationForm() {
  // State for the form inputs
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmittedData(formData); 
      setFormData({ name: "", email: "" }); 
    } else {
      alert("Please fill in both name and email.");
    }
  };

  const inputStyle = {
    padding: "10px",
    margin: "5px 0",
    width: "100%",
    boxSizing: "border-box",
  };
  const buttonStyle = {
    padding: "10px 15px",
    marginTop: "10px",
    cursor: "pointer",
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit} style={{ maxWidth: "300px" }}>
        <div>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name" // Important for handleChange
            value={formData.name}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email" // Important for handleChange
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>
        <button type="submit" style={buttonStyle}>
          Submit
        </button>
      </form>

      {/* Display submitted data only if it exists */}
      {submittedData && (
        <div
          style={{
            marginTop: "30px",
            border: "1px solid #ccc",
            padding: "15px",
          }}
        >
          <h3>Submitted Information:</h3>
          <p>
            <strong>Name:</strong> {submittedData.name}
          </p>
          <p>
            <strong>Email:</strong> {submittedData.email}
          </p>
        </div>
      )}
    </div>
  );
}

export default UserRegistrationForm;
