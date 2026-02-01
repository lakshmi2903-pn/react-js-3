import React, { useState } from "react";

function TabSwitcher() {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = [
    {
      title: "Profile",
      content: "View and edit your personal information here.",
    },
    {
      title: "Settings",
      content: "Manage your application preferences and privacy settings.",
    },
    {
      title: "Billing",
      content: "Review your payment history and update billing details.",
    },
  ];

  const activeContent = tabs[activeTab].content;

  const tabStyle = {
    padding: "10px 20px",
    cursor: "pointer",
    border: "1px solid #ccc",
    borderBottom: "none",
    backgroundColor: "#f1f1f1",
  };

  const activeTabStyle = {
    ...tabStyle,
    backgroundColor: "#fff",
    fontWeight: "bold",
    borderBottom: "1px solid #fff", 
  };

  const contentStyle = {
    padding: "20px",
    border: "1px solid #ccc",
    borderTop: "none",
    backgroundColor: "#fff",
  };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "sans-serif",
        maxWidth: "500px",
        margin: "auto",
      }}
    >
      <div style={{ display: "flex" }}>
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)} 
            style={activeTab === index ? activeTabStyle : tabStyle}
          >
            {tab.title}
          </button>
        ))}
      </div>

      <div style={contentStyle}>
        <p>{activeContent}</p>
      </div>
    </div>
  );
}

export default TabSwitcher;
