import React, { useState } from "react";

function Counter({ label }) {
  const [count, setCount] = useState(0);

  return (
    <div style={{ margin: "20px", textAlign: "center" }}>
      <h3>{label} Counter: {count}</h3>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(count + 1)} style={{ marginLeft: "10px" }}>
        +
      </button>
    </div>
  );
}

function MultipleCounters() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Multiple Independent Counters</h2>
      <Counter label="First" />
      <Counter label="Second" />
      <Counter label="Third" />
    </div>
  );
}

export default MultipleCounters;
