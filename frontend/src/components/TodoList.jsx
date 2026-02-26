import TodoItem from "./TodoItem";

function TodoList({ todos, onDelete, onToggle, onUpdate, setFilter,activeTodos,clearCompleted }) {
  return (
    <div>
      <div style={{ margin: "20px" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>
      <div>
        <p>{activeTodos} items left to complete</p>
      </div>
      <div>
        <button onClick={clearCompleted}>Clear all the completed Tasks</button>
      </div>

      <div>
        {todos.map((todo) => (
          <TodoItem
            key={todo._id}
            todo={todo}
            onDelete={onDelete}
            onToggle={onToggle}
            onUpdate={onUpdate}
          />
        ))}
      </div>
    </div>
  );
}

export default TodoList;