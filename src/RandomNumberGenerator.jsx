import React, { useState } from "react";

function RandomNumberGenerator() {
  const [number, setNumber] = useState(null);

  const generateNumber = () => {
    const random = Math.floor(Math.random() * 100) + 1; // 1–100
    setNumber(random);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Random Number Generator 🎲</h2>
      <button onClick={generateNumber}>Generate</button>
      {number !== null && <p>Random Number: {number}</p>}
    </div>
  );
}

export default RandomNumberGenerator;
