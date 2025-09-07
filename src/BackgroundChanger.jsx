import React, { useState } from "react";

function BackgroundChanger() {
  const colors = ["lightblue", "lightgreen", "lightcoral", "khaki", "plum"];
  const [index, setIndex] = useState(0);

  const changeColor = () => {
    setIndex((prevIndex) => (prevIndex + 1) % colors.length);
  };

  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: colors[index],
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column"
      }}
    >
      <h2>Background Color: {colors[index]}</h2>
      <button onClick={changeColor}>Change Background</button>
    </div>
  );
}

export default BackgroundChanger;
