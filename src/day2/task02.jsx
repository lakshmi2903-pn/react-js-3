// ProfileCard.jsx
const ProfileCard = ({ name, role, imageUrl }) => {
  const cardStyle = {
    width: "250px",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
    margin: "30px",
    backgroundColor: "whitesmoke",
    fontFamily: "Arial, sans-serif",
  };

  const imageStyle = {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "15px",
  };

  return (
    <div style={cardStyle}>
      <img src={imageUrl} alt={`${name}'s profile`} style={imageStyle} />
      <h2 style={{ fontSize: "1.5rem", margin: "10px 0" }}>{name}</h2>
      <p style={{ color: "#666", fontStyle: "italic" }}>{role}</p>
    </div>
  );
};

export default ProfileCard;
