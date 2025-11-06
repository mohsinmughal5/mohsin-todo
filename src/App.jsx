import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function App() {
  const [todos, setTodos] = useState([]);
  const API_URL = "https://jsonplaceholder.typicode.com/todos";

  
  useEffect(() => {
    fetch(API_URL + "?_limit=5")
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched data:", data);
        setTodos(data);
      })
      .catch((err) => console.error("Error fetching todos:", err));
  }, []);

  const addTodo = (text) => {
    const newTodo = {
      title: text,
      completed: false,
    };

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTodo),
    })
      .then((res) => res.json())
      .then((data) => {
        setTodos([...todos, { ...data, id: Date.now() }]);
      })
      .catch((err) => console.error("Error adding todo:", err));
  };

  const toggleComplete = (id) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed }),
    })
      .then((res) => res.json())
      .then(() => {
        setTodos(
          todos.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          )
        );
      });
  };

  const deleteTodo = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    }).then(() => setTodos(todos.filter((t) => t.id !== id)));
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold text-center mb-4">My To-Do List</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} toggleComplete={toggleComplete} deleteTodo={deleteTodo} />
    </div>
  );
}
