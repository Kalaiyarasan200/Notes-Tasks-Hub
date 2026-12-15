import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'

export default function NewNote() {
  const [, setNotes] = useLocalStorage('nth-notes', [])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      return
    }

    const newNote = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      content: content.trim(),
      updatedAt: new Date().toISOString(),
    }

    setNotes((prev) => [newNote, ...prev])
    navigate(`/notes/${newNote.id}`)
  }

  return (
    <div className="page">
      <div className="page-header page-header-row">
        <h1>New Note</h1>
        <Link to="/notes" className="btn btn-secondary">
          Cancel
        </Link>
      </div>

      <form className="note-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="note-title">Title</label>
          <input
            id="note-title"
            type="text"
            className="input"
            placeholder="Note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="note-content">Content</label>
          <textarea
            id="note-content"
            className="textarea"
            rows={8}
            placeholder="Write your note here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Save Note
          </button>
        </div>
      </form>
    </div>
  )
}
