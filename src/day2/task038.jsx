import React, { useState } from "react";
const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const isFormValid = formData.username && formData.email && formData.password;
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted Successfully!");
  };
  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        maxWidth: "300px",
      }}
    >
      <input name="username" placeholder="Username" onChange={handleChange} />
      <input
        name="email"
        type="email"
        placeholder="Email"
        onChange={handleChange}
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
      />
      <button
        type="submit"
        disabled={!isFormValid}
        style={{
          cursor: isFormValid ? "pointer" : "not-allowed",
          opacity: isFormValid ? 1 : 0.5,
        }}
      >
        Register
      </button>
    </form>
  );
};
export default RegistrationForm;
