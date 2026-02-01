import React, { useState, useEffect, useRef } from "react";

const TimerApp = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null); // Use a ref to hold the interval ID

  // Function to format time into MM:SS
  const formatTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const remainingSeconds = secs % 60;
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const startTimer = () => {
    if (!isRunning) {
      setIsRunning(true);
      intervalRef.current = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds + 1);
      }, 1000);
    }
  };

  const stopTimer = () => {
    if (isRunning) {
      clearInterval(intervalRef.current);
      setIsRunning(false);
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1 style={{ fontSize: "4rem", margin: "20px 0" }}>
        {formatTime(seconds)}
      </h1>
      <button
        onClick={startTimer}
        disabled={isRunning}
        style={{ padding: "10px", marginRight: "10px" }}
      >
        Start
      </button>
      <button
        onClick={stopTimer}
        disabled={!isRunning}
        style={{ padding: "10px" }}
      >
        Stop
      </button>
    </div>
  );
};

export default TimerApp;
