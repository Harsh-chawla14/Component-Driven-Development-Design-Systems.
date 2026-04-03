import React from "react";

function Card({ title }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px" }}>
      <h3>{title}</h3>
    </div>
  );
}

export default Card;