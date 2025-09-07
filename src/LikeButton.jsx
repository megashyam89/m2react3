import React, { useState } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontSize: "2rem" }}>
      <span 
        style={{ cursor: "pointer" }} 
        onClick={() => setLiked(!liked)}
      >
        {liked ? "❤️" : "🤍"}
      </span>
      <p>{liked ? "You liked this!" : "Click the heart to like."}</p>
    </div>
  );
}

export default LikeButton;
