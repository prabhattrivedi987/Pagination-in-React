import React from "react";
import "./Card.css";
const Card = ({ item }) => {
  return (
    <div className="card-container">
      <img src={item.thumbnail} alt="items-image" className="img" />
      <hr />
      <p className="title">{item.title}</p>
    </div>
  );
};

export default Card;
