import { createContext, useContext, useState } from 'react'
import {
  addTodo as createTodo,
  deleteTodo as removeTodo,
  editTodo as renameTodo,
  getTodos,
  saveTodos,
  toggleTodo as toggleTodoCompletion,
} from '../services/todoService.js'

const TodoContext = createContext(null)

export function TodoProvider({ userId, children }) {
  const [todos, setTodos] = useState(() => getTodos(userId))

  function commit(nextTodos) {
    setTodos(nextTodos)
    saveTodos(userId, nextTodos)
  }

  function addTodo(title) {
    commit(createTodo(todos, title))
  }

  function toggleTodo(todoId) {
    commit(toggleTodoCompletion(todos, todoId))
  }

  function editTodo(todoId, title) {
    commit(renameTodo(todos, todoId, title))
  }

  function deleteTodo(todoId) {
    commit(removeTodo(todos, todoId))
  }

  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, editTodo, deleteTodo }}>
      {children}
    </TodoContext.Provider>
  )
}

export function useTodos() {
  const context = useContext(TodoContext)
  if (!context) throw new Error('useTodos must be used inside TodoProvider')
  return context
}
