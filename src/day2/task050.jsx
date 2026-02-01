import React from "react";

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
  },
  sidebar: {
    width: "250px",
    backgroundColor: "#333",
    color: "white",
    padding: "20px",
    boxShadow: "2px 0 5px rgba(0,0,0,0.1)",
  },
  mainContentArea: {
    flexGrow: 1, 
    padding: "20px",
    backgroundColor: "#f4f4f4",
  },
};

const LayoutWithSidebar = ({ sidebarContent, children }) => {
  return (
    <div style={styles.container}>
      {/* Sidebar Area */}
      <aside style={styles.sidebar}>{sidebarContent}</aside>

      {/* Main Content Area */}
      <main style={styles.mainContentArea}>{children}</main>
    </div>
  );
};

export default LayoutWithSidebar;
