import React, { useEffect } from "react";

function MyComponent() {
  useEffect(() => {
    console.log("Component has mounted!");

    return () => {
      console.log("Component is unmounting");
    };
  }, []);

  return <div>Check your console for the mount message.</div>;
}

export default MyComponent;
