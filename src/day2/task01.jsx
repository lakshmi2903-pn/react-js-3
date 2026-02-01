import React from "react";
function Welcome(props) {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome, {props.name || "Guest"}!</h1>
      <p>We are glad to have you here.</p>
    </div>
  );
}

export default Welcome;
