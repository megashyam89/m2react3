import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count - 1)}>- Decrement</button>
      <button onClick={() => setCount(count + 1)} style={{ marginLeft: "10px" }}>
        + Increment
      </button>
    </div>
  );
}

export default Counter;
