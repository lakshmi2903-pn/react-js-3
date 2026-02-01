// Footer.jsx
const Footer = () => {
  const footerStyle = {
    backgroundColor: "#333",
    color: "#fff",
    padding: "10px 20px",
    textAlign: "center",
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer style={footerStyle}>
      <p>&copy; {currentYear} My React App | All rights reserved.</p>
    </footer>
  );
};

export default Footer;
