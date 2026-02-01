import React, { useState, useEffect } from "react";

function DynamicTitlePage() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Updates title whenever 'count' changes
    document.title = `Count is ${count}`;

    // Optional: Reset title when component unmounts
    return () => {
      document.title = "Default Title";
    };
  }, [count]);

  return (
    <button onClick={() => setCount(count + 1)}>
      Increment and Update Title
    </button>
  );
}
export default DynamicTitlePage;
