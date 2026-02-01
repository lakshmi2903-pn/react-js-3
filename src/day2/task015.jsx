// Header.jsx
const Header = () => {
  const headerStyle = {
    backgroundColor: "#333",
    color: "#fff",
    padding: "10px 20px",
    textAlign: "center",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  };

  return (
    <header style={headerStyle}>
      <h1>My React App</h1>
      <nav>
        <a href="#" style={{ color: "#fff", margin: "0 10px" }}>
          Home
        </a>
        <a href="#" style={{ color: "#fff", margin: "0 10px" }}>
          About
        </a>
        <a href="#" style={{ color: "#fff", margin: "0 10px" }}>
          Contact
        </a>
      </nav>
    </header>
  );
};

export default Header;
