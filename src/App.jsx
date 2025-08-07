import { useEffect, useState } from 'react'
import TodoList from './components/TodoList'
import TodoForm from './components/TodoForm'
import Button from './components/Button'
import { AnimatePresence, motion } from 'framer-motion'
import './App.css'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })

  const [filter, setFilter] = useState('all')
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) return savedTheme === 'dark'

    // No saved theme? Check system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    const html = document.documentElement
    if (darkMode) {
      html.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      html.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [darkMode])

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    }
    setTodos([...todos, newTodo])
  }

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const updateTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    )
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100 flex items-center justify-center p-4 relative">
      <div className="absolute top-4 right-4">
        <button
          aria-label="Toggle dark mode"
          onClick={() => setDarkMode(!darkMode)}
          className="text-2xl"
        >
          {darkMode ? '🌙' : '☀️'}
        </button>
      </div>

      <motion.div
        className="w-full max-w-xl bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 space-y-6"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <h1 className="text-3xl font-bold text-blue-600 dark:text-blue-400 text-center">
          My First REACT Todo App
        </h1>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-3">
          {['all', 'active', 'completed'].map((type) => (
            <Button
              key={type}
              onClick={() => setFilter(type)}
              aria-label={`Filter todos: ${type}`}
              className={
                filter === type
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200'
              }
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Button>
          ))}
        </div>

        {/* Todo Form */}
        <TodoForm addTodo={addTodo} />

        {/* Todo List with Animations */}
        <AnimatePresence>
          <TodoList
            todos={filteredTodos}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
            updateTodo={updateTodo}
          />
        </AnimatePresence>
      </motion.div>

      <footer className="absolute bottom-4 text-center text-gray-500 text-sm dark:text-gray-400">
        Made with ❤️ by{' '}
        <a
          href="https://github.com/awinooliyo"
          className="text-blue-500 hover:underline"
          target='_blank'
        >
          Erick O. Awino
        </a>
      </footer>
    </div>
  )
}

export default App
