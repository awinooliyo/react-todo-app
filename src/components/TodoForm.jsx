import { useState } from 'react'
import Button from './Button'

function TodoForm({ addTodo }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (trimmed) {
      addTodo(trimmed)
      setText('')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-3 w-full"
      aria-label="Add new todo form"
    >
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type to add a new todo..."
        className="flex-grow px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 transition-all duration-200"
        aria-label="New todo text"
      />
      <Button
        type="submit"
        className={`bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50`}
        disabled={!text.trim()}
        aria-label="Add todo"
      >
        Add
      </Button>
    </form>
  )
}

export default TodoForm
