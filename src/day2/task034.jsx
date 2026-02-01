import React from "react";

const Card = ({ title, imageUrl, children, footerAction }) => {
  return (
    <div className="card">
      {imageUrl && <img src={imageUrl} alt={title} className="card-img" />}
      <div className="card-header">
        <h2 className="card-title">{title}</h2>
      </div>
      <div className="card-body">{children}</div>
      {footerAction && (
        <div className="card-footer">
          <button onClick={footerAction}>View More</button>
        </div>
      )}
    </div>
  );
};

export default Card;
