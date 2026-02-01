import React from "react";

function Child(props) {
  return (
    <div className="bio">
      <h2>{props.name}</h2>
      {/* Accessing props using dot notation */}
      <p>Age: {props.age}</p>
      <p className="bio">{props.bio}</p>
    </div>
  );
}

export default Child;
