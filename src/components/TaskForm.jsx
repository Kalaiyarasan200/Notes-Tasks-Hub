import { useRef, useState } from 'react'

export const TASK_CATEGORIES = ['Work', 'Personal', 'Shopping']

export default function TaskForm({ onAddTask }) {
  const [text, setText] = useState('')
  const [category, setCategory] = useState(TASK_CATEGORIES[0])
  const inputRef = useRef(null)

  function handleSubmit(event) {
    event.preventDefault()

    const trimmed = text.trim()
    if (!trimmed) {
      return
    }

    onAddTask(trimmed, category)
    setText('')
    inputRef.current?.focus()
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        className="input"
        placeholder="Add a new task..."
        aria-label="Task description"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select
        className="select"
        aria-label="Task category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {TASK_CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <button type="submit" className="btn btn-primary">
        Add
      </button>
    </form>
  )
}
