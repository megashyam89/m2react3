import React, { useState } from "react";

function CharacterCounter() {
  const [text, setText] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Character Counter</h2>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />
      <p>Character count: {text.length}</p>
    </div>
  );
}

export default CharacterCounter;
