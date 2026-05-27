import API from "../api/axios";

export default function TodoItem({ todo, refresh }) {

  const toggle = async () => {
    await API.patch(`/todos/${todo._id}/status`);
    refresh();
  };

  const deleteTodo = async () => {
    await API.delete(`/todos/${todo._id}`);
    refresh();
  };

  return (
    <div className="todo">
      <input type="checkbox" checked={todo.completed} onChange={toggle} />

      <span style={{
        textDecoration: todo.completed ? "line-through" : "none"
      }}>
        {todo.title}
      </span>

      <button onClick={deleteTodo}>Delete</button>
    </div>
  );
}