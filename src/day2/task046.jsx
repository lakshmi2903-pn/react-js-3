import React, { useState } from "react";

const StepOne = ({ formData, handleChange }) => (
  <div style={{ padding: "10px" }}>
    <h2>Step 1: Contact Details</h2>
    <input
      name="email"
      placeholder="Email Address"
      value={formData.email || ""}
      onChange={handleChange}
      required
      style={{ padding: "8px" }}
    />
  </div>
);

const StepTwo = ({ formData, handleChange }) => (
  <div style={{ padding: "10px" }}>
    <h2>Step 2: Shipping Info</h2>
    <input
      name="address"
      placeholder="Shipping Address"
      value={formData.address || ""}
      onChange={handleChange}
      required
      style={{ padding: "8px" }}
    />
  </div>
);

// --- Main Form Wizard App Component ---
const FormWizardApp = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setCurrentStep((prev) => prev + 1);
  const prevStep = () => setCurrentStep((prev) => prev - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Form Submitted: \nEmail: ${formData.email}\nAddress: ${formData.address}`,
    );
    // Reset form after submission
    setCurrentStep(1);
    setFormData({});
  };

  // Helper to render the correct step
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <StepOne formData={formData} handleChange={handleChange} />;
      case 2:
        return <StepTwo formData={formData} handleChange={handleChange} />;
      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <p>Step {currentStep} of 2</p>

      {renderStep()}

      <div style={buttonContainerStyle}>
        {/* Back Button (hidden on Step 1) */}
        {currentStep > 1 && (
          <button type="button" onClick={prevStep} style={buttonStyle}>
            Back
          </button>
        )}

        {/* Next/Submit Button */}
        {currentStep < 2 ? (
          <button type="button" onClick={nextStep} style={buttonStyle}>
            Next
          </button>
        ) : (
          <button
            type="submit"
            style={{ ...buttonStyle, background: "green", color: "white" }}
          >
            Submit
          </button>
        )}
      </div>
    </form>
  );
};

const formStyle = {
  maxWidth: "400px",
  margin: "20px auto",
  border: "1px solid #ccc",
  padding: "20px",
  borderRadius: "8px",
};

const buttonContainerStyle = {
  marginTop: "20px",
  display: "flex",
  justifyContent: "space-between",
};

const buttonStyle = {
  padding: "10px 15px",
  cursor: "pointer",
};

export default FormWizardApp;
