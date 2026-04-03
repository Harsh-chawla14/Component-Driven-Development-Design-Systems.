import React from "react";

function Button({ text, variant = "primary", disabled = false, onClick }) {
  const styles = {
    primary: "#007bff",
    secondary: "#6c757d",
  };

  return (
    <button
      onClick={onClick} 
      disabled={disabled}
      style={{
        backgroundColor: styles[variant],
        color: "#fff",
        padding: "10px 15px",
        border: "none",
        cursor: "pointer",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      {text}
    </button>
  );
}

export default Button;