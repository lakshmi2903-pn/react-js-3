import React from "react";

// --- Stat Card Component ---
const StatCard = ({ title, value, color }) => {
  return (
    <div
      style={{
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
        borderLeft: `5px solid ${color}`,
        textAlign: "center",
      }}
    >
      <h3 style={{ margin: "0 0 10px 0", color: "#666" }}>{title}</h3>
      <p
        style={{
          fontSize: "2.5rem",
          fontWeight: "bold",
          margin: 0,
          color: color,
        }}
      >
        {value}
      </p>
    </div>
  );
};

// --- Main Dashboard App Component ---
const SimpleDashboard = () => {
  return (
    <div style={dashboardContainerStyle}>
      <h1 style={{ gridColumn: "1 / -1" }}>Analytics Dashboard</h1>

      {/* 
        Using the StatCard component with different props
      */}
      <StatCard title="Total Users" value="1,245" color="#007bff" />
      <StatCard title="Avg. Sessions" value="56 min" color="#28a745" />
      <StatCard title="Revenue" value="$45,100" color="#ffc107" />
      <StatCard title="Open Issues" value="14" color="#dc3545" />

      <div
        style={{
          gridColumn: "1 / -1",
          marginTop: "20px",
          padding: "20px",
          backgroundColor: "#fff",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          borderRadius: "8px",
        }}
      >
        <h2>Quick Overview</h2>
        <p>A simple area for charts or tables can be placed here.</p>
      </div>
    </div>
  );
};

const dashboardContainerStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px",
  padding: "20px",
  backgroundColor: "#f4f7f9",
  minHeight: "100vh",
};

export default SimpleDashboard;
