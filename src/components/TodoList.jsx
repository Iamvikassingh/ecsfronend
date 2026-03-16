import TodoItem from './TodoItem';

export default function TodoList({
  todos,
  onToggleTodo,
  onUpdateTodo,
  onDeleteTodo,
}) {
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="todo-list-container">
      <div className="todo-stats">
        <p>
          Total: {todos.length} | Completed: {completedCount} | Pending:{' '}
          {todos.length - completedCount}
        </p>
      </div>

      {todos.length === 0 ? (
        <div className="empty-state">
          <p>No todos yet. Add one to get started!</p>
        </div>
      ) : (
        <div className="todo-list">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggleTodo}
              onUpdate={onUpdateTodo}
              onDelete={onDeleteTodo}
            />
          ))}
        </div>
      )}
    </div>
  );
}
