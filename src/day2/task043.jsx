import React, { useState } from "react";

const BMICalculator = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    if (weight > 0 && height > 0) {
      // Formula: kg / m^2 (Height converted from cm to meters)
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(bmiValue);

      // Determine Category
      if (bmiValue < 18.5) setMessage("Underweight");
      else if (bmiValue >= 18.5 && bmiValue < 24.9) setMessage("Normal weight");
      else if (bmiValue >= 25 && bmiValue < 29.9) setMessage("Overweight");
      else setMessage("Obese");
    } else {
      alert("Please enter valid positive numbers");
    }
  };

  const resetForm = () => {
    setWeight("");
    setHeight("");
    setBmi(null);
    setMessage("");
  };

  return (
    <div
      style={{
        maxWidth: "350px",
        margin: "50px auto",
        textAlign: "center",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
      }}
    >
      <h2>BMI Calculator</h2>
      <form onSubmit={calculateBMI}>
        <div style={{ marginBottom: "10px" }}>
          <label>Weight (kg): </label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="e.g. 70"
            required
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Height (cm): </label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="e.g. 175"
            required
          />
        </div>
        <button type="submit" style={{ marginRight: "10px" }}>
          Calculate
        </button>
        <button type="button" onClick={resetForm}>
          Reset
        </button>
      </form>

      {bmi && (
        <div style={{ marginTop: "20px" }}>
          <h3>Your BMI: {bmi}</h3>
          <p>
            Category: <strong>{message}</strong>
          </p>
        </div>
      )}
    </div>
  );
};

export default BMICalculator;