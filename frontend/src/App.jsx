import { useState, useEffect } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import axios from "axios";

const API = "http://localhost:5001/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  // ✅ fetch todos
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await axios.get(API);
      setTodos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ filter
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const activeTodos = todos.filter((todo) => !todo.completed).length;

  // ✅ add
  const addTodo = async (text) => {
    try {
      const res = await axios.post(API, { text });
      setTodos([res.data, ...todos]);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ delete
  const deleteTodo = async (id) => {
    try {
      console.log(id);
      await axios.delete(`${API}/${id}`);
      setTodos(todos.filter((todo) => todo._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ toggle
  const toggleTodo = async (id) => {
    try {
      const res = await axios.put(`${API}/${id}`);
      setTodos(todos.map((todo) => (todo._id === id ? res.data : todo)));
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ update text
  const updateTodo = async (id, newText) => {
    try {
      const res = await axios.put(`${API}/${id}`, { text: newText });
      setTodos(todos.map((todo) => (todo._id === id ? res.data : todo)));
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ clear completed
  const clearCompleted = async () => {
    try {
      const completedTodos = todos.filter((t) => t.completed);

      for (let todo of completedTodos) {
        await axios.delete(`${API}/${todo._id}`);
      }

      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Advanced Todo App</h1>

      <TodoInput onAdd={addTodo} />

      <TodoList
        todos={filteredTodos}
        onDelete={deleteTodo}
        onToggle={toggleTodo}
        onUpdate={updateTodo}
        setFilter={setFilter}
        activeTodos={activeTodos}
        clearCompleted={clearCompleted}
      />
    </div>
  );
}

export default App;