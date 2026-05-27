import { useEffect, useState } from "react";
import API from "../api/axios";
import TodoItem from "../components/TodoItem";

export default function Dashboard() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTodos = async () => {
    const res = await API.get("/todos");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    await API.post("/todos", { title });
    setTitle("");
    fetchTodos();
  };

  return (
    <div className="container">
      <h2>My Todos</h2>

      <div className="add-box">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add task..."
        />
        <button onClick={addTodo}>Add</button>
      </div>

      {todos.map(todo => (
        <TodoItem key={todo._id} todo={todo} refresh={fetchTodos} />
      ))}
    </div>
  );
}