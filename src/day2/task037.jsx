import React, { useState, useEffect } from "react";

const Notification = ({ message }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="alert-box">
      <span>{message}</span>
      <button onClick={() => setIsVisible(false)}>&times;</button>
    </div>
  );
};

export default Notification;
