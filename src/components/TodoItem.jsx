import { useState } from 'react'
import Icon from './Icon.jsx'

function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)
  const [error, setError] = useState('')

  function saveEdit(event) {
    event.preventDefault()
    const cleanTitle = draft.trim()
    if (!cleanTitle) {
      setError('A task title is required.')
      return
    }
    onEdit(todo.id, cleanTitle)
    setIsEditing(false)
    setError('')
  }

  function cancelEdit() {
    setDraft(todo.title)
    setError('')
    setIsEditing(false)
  }

  function confirmDelete() {
    if (window.confirm('Delete “' + todo.title + '”? This can’t be undone.')) {
      onDelete(todo.id)
    }
  }

  const addedDate = new Date(todo.createdAt)
  const isToday = addedDate.toDateString() === new Date().toDateString()
  const dateLabel = isToday
    ? 'Added today'
    : 'Added ' + new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
    }).format(addedDate)

  return (
    <li className={'todo-row' + (todo.completed ? ' is-complete' : '')}>
      <button
        type="button"
        className="todo-check"
        aria-label={(todo.completed ? 'Mark as active: ' : 'Mark as completed: ') + todo.title}
        aria-pressed={todo.completed}
        onClick={() => onToggle(todo.id)}
      >
        {todo.completed && <Icon name="check" size={14} />}
      </button>
      {isEditing ? (
        <form className="edit-task-form" onSubmit={saveEdit}>
          <label className="sr-only" htmlFor={'edit-' + todo.id}>Edit task</label>
          <input
            autoFocus
            id={'edit-' + todo.id}
            value={draft}
            maxLength={200}
            onChange={(event) => {
              setDraft(event.target.value)
              if (error) setError('')
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'edit-error-' + todo.id : undefined}
          />
          <button className="icon-button edit-save" type="submit" aria-label="Save task">
            <Icon name="check" size={16} />
          </button>
          <button className="icon-button" type="button" onClick={cancelEdit} aria-label="Cancel editing">
            <Icon name="close" size={16} />
          </button>
      {error && <span className="field-error edit-error" id={'edit-error-' + todo.id} role="alert">{error}</span>}
        </form>
      ) : (
        <>
          <div className="todo-copy">
            <span className="todo-title">{todo.title}</span>
            <span className="todo-date">{dateLabel}</span>
          </div>
          <div className="todo-actions">
            <button
              type="button"
              className="icon-button"
              aria-label={'Edit ' + todo.title}
              onClick={() => {
                setDraft(todo.title)
                setIsEditing(true)
              }}
            >
              <Icon name="edit" size={16} />
            </button>
            <button
              type="button"
              className="icon-button delete-button"
              aria-label={'Delete ' + todo.title}
              onClick={confirmDelete}
            >
              <Icon name="trash" size={16} />
            </button>
          </div>
        </>
      )}
    </li>
  )
}

export default TodoItem
