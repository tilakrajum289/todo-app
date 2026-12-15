import { useState } from 'react'
import Icon from './Icon.jsx'

function AddTodoForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const cleanTitle = title.trim()
    if (!cleanTitle) {
      setError('Give your task a title to add it.')
      return
    }
    if (cleanTitle.length > 200) {
      setError('Keep task titles under 200 characters.')
      return
    }
    onAdd(cleanTitle)
    setTitle('')
    setError('')
  }

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="new-task">Add a task</label>
      <span className="add-task-icon"><Icon name="plus" size={19} /></span>
      <input
        id="new-task"
        type="text"
        placeholder="What would you like to get done?"
        value={title}
        maxLength={200}
        onChange={(event) => {
          setTitle(event.target.value)
          if (error) setError('')
        }}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'new-task-error' : undefined}
      />
      <span className="add-shortcut">ENTER</span>
      <button type="submit" className="add-task-button">
        <Icon name="plus" size={17} />
        <span>Add task</span>
      </button>
      {error && <span className="field-error add-task-error" id="new-task-error" role="alert">{error}</span>}
    </form>
  )
}

export default AddTodoForm
