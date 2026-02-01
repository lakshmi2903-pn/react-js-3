import React, { useState } from "react";

function ToggleButton() {
  const [isDisabled, setIsDisabled] = useState(false);

  return (
    <div>
      <button disabled={isDisabled} onClick={() => alert("Clicked!")}>
        Click Me
      </button>
      <button onClick={() => setIsDisabled(!isDisabled)}>
        {isDisabled ? "Enable" : "Disable"} First Button
      </button>
    </div>
  );
}
export default ToggleButton;
