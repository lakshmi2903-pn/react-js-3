import React, { useState } from "react";

function MultiInputForm() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Submitting User: ${formData.username}, Email: ${formData.email}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Simple Multi-Input Form</h2>

      <label>
        Username:
        <input
          type="text"
          name="username" // Name matches the state key
          value={formData.username}
          onChange={handleChange}
        />
      </label>

      <label>
        Email:
        <input
          type="email"
          name="email" // Name matches the state key
          value={formData.email}
          onChange={handleChange}
        />
      </label>

      <button type="submit">Submit</button>

      <p>Current username in state: **{formData.username}**</p>
      <p>Current email in state: **{formData.email}**</p>
    </form>
  );
}

export default MultiInputForm;
