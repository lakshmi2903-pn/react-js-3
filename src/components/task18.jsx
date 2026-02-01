import React, { useState } from "react";

// Loading Spinner component
const LoadingSpinner = () => (
  <div className="spinner-container">
    <div className="loader" aria-label="Loading content"></div>
    <p>Please wait...</p>
  </div>
);

// Error Message component
const ErrorMessage = ({ message }) => (
  <div className="error-container" role="alert">
    <strong>Error:</strong> {message || "An unexpected error occurred."}
  </div>
);

// Success component
const SuccessMessage = () => <div>Data loaded successfully!</div>;

function StatusPanel({ status, errorMsg }) {
  const currentStatus = status || "loading";

  let content;

  if (currentStatus === "loading") {
    content = <LoadingSpinner />;
  } else if (currentStatus === "error") {
    content = <ErrorMessage message={errorMsg} />;
  } else if (currentStatus === "success") {
    content = <SuccessMessage />;
  } else {
    content = null;
  }

  return <section className="panel-wrapper">{content}</section>;
}

export default StatusPanel;
