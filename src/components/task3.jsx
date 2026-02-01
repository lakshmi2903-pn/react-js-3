import React from "react";
const MyName = () => {
  const name = "Lakshmi";
  const nameColor = { color: "skyblue" };
  return (
    <div>
      <h1 className="name">
        Hello, <span style={nameColor}> {name}</span> !
      </h1>
    </div>
  );
};

export default MyName;
