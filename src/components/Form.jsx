import React, { useState } from "react";

const Form = () => {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p data-testid="output">{name}</p>
    </div>
  );
};

export default Form;