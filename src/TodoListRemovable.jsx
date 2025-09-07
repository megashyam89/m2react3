import React, { useState } from "react";

function TodoListRemovable() {
  const [todos, setTodos] = useState(["Learn React", "Build a Project", "Get a Job"]);

  const removeTodo = (indexToRemove) => {
    setTodos(todos.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Todo List (Removable)</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {todo}{" "}
            <button onClick={() => removeTodo(index)} style={{ marginLeft: "10px" }}>
              ❌ Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoListRemovable;
