import { useState } from "react";

export default function NumberedList() {
  const [tasks] = useState([
    "HTML",
    "CSS",
    "BOOSTRAP",
    "JAVASCRIPT",
    "REACT JS",
  ]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>My Tasks</h2>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {tasks.map((task, index) => (
          <li
            key={index}
            style={{
              padding: "10px",
              borderBottom: "1px solid #ddd",
              backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#fff",
            }}
          >
            {/* Displaying index + 1 for human-readable numbering */}
            <strong>Item #{index + 1}:</strong> {task}
            <span
              style={{ color: "#888", fontSize: "0.8rem", marginLeft: "10px" }}
            >
              (Array Index: {index})
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
