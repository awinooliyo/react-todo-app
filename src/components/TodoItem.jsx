import { useState } from 'react'
import { motion } from 'framer-motion'

function TodoItem({ todo, toggleTodo, deleteTodo, updateTodo }) {
  const [isEditing, setIsEditing] = useState(false)
  const [newText, setNewText] = useState(todo.text)

  const handleUpdate = () => {
    if (!newText.trim()) return
    updateTodo(todo.id, newText.trim())
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleUpdate()
    if (e.key === 'Escape') {
      setIsEditing(false)
      setNewText(todo.text)
    }
  }

  return (
    <motion.li
      initial={{ opacity: 0, y: -5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 5 }}
      layout
      className={`flex items-center justify-between gap-3 p-3 border rounded-md shadow-sm transition dark:bg-gray-800 dark:border-gray-700 ${
        todo.completed ? 'bg-green-50 text-gray-500 dark:bg-green-900/40' : 'bg-white dark:text-white'
      }`}
      aria-label={`Todo item: ${todo.text}`}
    >
      {isEditing ? (
        <div className="flex items-center gap-2 flex-grow">
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-grow border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500"
            autoFocus
            aria-label="Edit todo text"
          />
          <button
            type="button"
            onClick={handleUpdate}
            className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600 transition"
            aria-label="Save edit"
          >
            Save
          </button>
        </div>
      ) : (
        <>
          <span
            onClick={() => toggleTodo(todo.id)}
            className={`flex-grow cursor-pointer select-none transition ${
              todo.completed ? 'line-through opacity-70' : ''
            }`}
            aria-label={`Mark todo as ${todo.completed ? 'incomplete' : 'complete'}`}
          >
            {todo.text}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="text-blue-500 hover:text-blue-700 transition"
              title="Edit todo"
              aria-label="Edit todo"
            >
              ✏️
            </button>
            <button
              type="button"
              onClick={() => deleteTodo(todo.id)}
              className="text-red-500 hover:text-red-700 transition"
              title="Delete todo"
              aria-label="Delete todo"
            >
              🗑️
            </button>
          </div>
        </>
      )}
    </motion.li>
  )
}

export default TodoItem
