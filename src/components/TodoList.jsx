import TodoItem from './TodoItem'

function TodoList({ todos, toggleTodo, deleteTodo, updateTodo }) {
  return (
    <ul className="flex flex-col gap-3 py-4">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          updateTodo={updateTodo}
        />
      ))}
    </ul>
  )
}

export default TodoList
