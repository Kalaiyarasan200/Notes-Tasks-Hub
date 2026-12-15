import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Card from '../components/Card'
import { useLocalStorage } from '../hooks/useLocalStorage'

export default function EditNote() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [notes, setNotes] = useLocalStorage('nth-notes', [])

  const note = notes.find((item) => item.id === id)
  const [title, setTitle] = useState(note ? note.title : '')
  const [content, setContent] = useState(note ? note.content : '')

  if (!note) {
    return (
      <div className="page">
        <Card title="Note not found">
          <p className="muted">Cannot edit a note that does not exist.</p>
          <div className="form-actions">
            <Link to="/notes" className="btn btn-primary">
              Back to Notes
            </Link>
          </div>
        </Card>
      </div>
    )
  }

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      return
    }

    setNotes((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              title: trimmedTitle,
              content: content.trim(),
              updatedAt: new Date().toISOString(),
            }
          : item
      )
    )
    navigate(`/notes/${id}`)
  }

  return (
    <div className="page">
      <div className="page-header page-header-row">
        <h1>Edit Note</h1>
        <Link to={`/notes/${id}`} className="btn btn-secondary">
          Cancel
        </Link>
      </div>

      <form className="note-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="edit-note-title">Title</label>
          <input
            id="edit-note-title"
            type="text"
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="edit-note-content">Content</label>
          <textarea
            id="edit-note-content"
            className="textarea"
            rows={8}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  )
}
