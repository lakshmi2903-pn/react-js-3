// Card.jsx
import React from "react";

const ResCards = ({ title, subtitle, children, image, footer, onClick }) => {
  return (
    <div
      onClick={onClick}
      style={{
        border: "1px solid #e0e0e0",
        borderRadius: "12px",
        overflow: "hidden",
        backgroundColor: "#fff",
        boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
        transition: "transform 0.2s, box-shadow 0.2s",
        cursor: onClick ? "pointer" : "default",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
      // Adding a simple hover effect via JS for example purposes
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-4px)")
      }
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      {/* Header Image Slot */}
      {image && (
        <img
          src={image}
          alt={title}
          style={{ width: "100%", height: "200px", objectFit: "cover" }}
        />
      )}

      {/* Content Area */}
      <div style={{ padding: "20px", flexGrow: 1 }}>
        {title && (
          <h3 style={{ margin: "0 0 8px 0", fontSize: "1.25rem" }}>{title}</h3>
        )}
        {subtitle && (
          <p
            style={{ margin: "0 0 16px 0", color: "#666", fontSize: "0.9rem" }}
          >
            {subtitle}
          </p>
        )}
        <div style={{ lineHeight: "1.5", color: "#444" }}>{children}</div>
      </div>

      {/* Footer Slot */}
      {footer && (
        <div
          style={{
            padding: "15px 20px",
            borderTop: "1px solid #eee",
            backgroundColor: "#fafafa",
          }}
        >
          {footer}
        </div>
      )}
    </div>
  );
};

export default ResCards;
