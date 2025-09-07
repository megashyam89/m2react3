import React, { useState } from "react";

function UserObjectState() {
  const [user, setUser] = useState({
    name: "Shyam",
    age: 20
  });

  const increaseAge = () => {
    setUser((prevUser) => ({
      ...prevUser,        
      age: prevUser.age + 1 
    }));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>User Info</h2>
      <p>
        <strong>Name:</strong> {user.name}
      </p>
      <p>
        <strong>Age:</strong> {user.age}
      </p>
      <button onClick={increaseAge}>Increase Age</button>
    </div>
  );
}

export default UserObjectState;
