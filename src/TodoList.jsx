import React, { useState } from "react";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim() === "") return; 
    setTodos([...todos, input]); 
    setInput(""); 
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Todo List</h2>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a todo"
      />
      <button onClick={addTodo} style={{ marginLeft: "10px" }}>
        Add
      </button>

      <ul style={{ marginTop: "20px", listStyle: "none", padding: 0 }}>
        {todos.map((todo, index) => (
          <li key={index}>✅ {todo}</li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
