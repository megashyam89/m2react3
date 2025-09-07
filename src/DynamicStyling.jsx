import React, { useState } from "react";

function DynamicStyling() {
  const colors = ["red", "green", "blue", "purple", "orange"];
  const [colorIndex, setColorIndex] = useState(0);

  const changeColor = () => {
    setColorIndex((prev) => (prev + 1) % colors.length);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2 style={{ color: colors[colorIndex] }}>
        shyam
      </h2>
      <button onClick={changeColor}>Change Color</button>
    </div>
  );
}

export default DynamicStyling;
