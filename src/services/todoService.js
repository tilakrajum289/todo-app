function storageKey(userId) {
  return 'momentum:todos:' + userId
}

function makeId() {
  return globalThis.crypto?.randomUUID?.() ||
    Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export function getTodos(userId) {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey(userId)) || '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

export function saveTodos(userId, todos) {
  localStorage.setItem(storageKey(userId), JSON.stringify(todos))
}

export function addTodo(todos, title) {
  return [{
    id: makeId(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  }, ...todos]
}

export function toggleTodo(todos, todoId) {
  return todos.map((todo) =>
    todo.id === todoId ? { ...todo, completed: !todo.completed } : todo,
  )
}

export function editTodo(todos, todoId, title) {
  return todos.map((todo) =>
    todo.id === todoId ? { ...todo, title } : todo,
  )
}

export function deleteTodo(todos, todoId) {
  return todos.filter((todo) => todo.id !== todoId)
}
