// CustomButton.jsx
const CustomButton = ({ label, onClick, color = "#007bff" }) => {
  const style = {
    padding: "10px 20px",
    margin: "10px",
    borderRadius: "8px",
    border: "none",
    color: "white",
    backgroundColor: color,
    cursor: "pointer",
    fontSize: "1rem",
  };

  return (
    <button onClick={onClick} style={style}>
      {label}
    </button>
  );
};

export default CustomButton;
