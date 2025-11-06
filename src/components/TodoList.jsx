const TodoList = ({ todos, toggleComplete, deleteTodo }) => {
  if (!todos || todos.length === 0) {
    return <p className="text-gray-500 text-center">No todos yet.</p>;
  }

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex justify-between items-center bg-gray-100 p-2 rounded"
        >
          <span
            onClick={() => toggleComplete(todo.id)}
            className={`cursor-pointer ${
              todo.completed ? "line-through text-gray-400" : ""
            }`}
          >
            {todo.title}
          </span>
          <button
            onClick={() => deleteTodo(todo.id)}
            className="text-red-500 hover:text-red-700"
          >
            ✖
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;